"use server";

import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { generateCopywriting, generateSEO } from "@/services/ai";
import { generateSiteHTML } from "@/services/site-generator";
import { canGenerate } from "@/config/plans";
import { generateSlug } from "@/lib/utils";
import { rateLimit } from "@/lib/rate-limit";
import { revalidatePath } from "next/cache";
import type { ProjectData, SiteColors, ContactInfo, SocialMedia, VisualStyle } from "@/types";

export async function generateSiteContent(projectId: string) {
  const user = await requireAuth();

  // Rate limiting: 5 generations per minute
  const rateLimitResult = await rateLimit(5, 60_000);
  if (!rateLimitResult.success) {
    throw new Error("Demasiadas solicitudes. Intenta de nuevo en un minuto.");
  }

  // Check generation limits
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const generationsThisMonth = await db.generationLog.count({
    where: {
      userId: user.id,
      createdAt: { gte: startOfMonth },
    },
  });

  if (!canGenerate(user.plan, generationsThisMonth)) {
    throw new Error(
      "Has alcanzado el límite de generaciones de este mes. Actualiza tu plan para más generaciones."
    );
  }

  // Get project
  const project = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
  });

  if (!project) {
    throw new Error("Proyecto no encontrado");
  }

  // Update status
  await db.project.update({
    where: { id: projectId },
    data: { status: "GENERATING" },
  });

  const startTime = Date.now();

  try {
    // Prepare project data
    const projectData: ProjectData = {
      businessName: project.businessName,
      industry: project.industry,
      description: project.description,
      services: project.services as string[],
      style: project.style as VisualStyle,
      colors: project.colors as SiteColors,
      contact: project.contact as ContactInfo,
      socialMedia: project.socialMedia as SocialMedia | undefined,
    };

    // Generate content with AI (parallel)
    const [content, seo] = await Promise.all([
      generateCopywriting(projectData),
      generateSEO(projectData),
    ]);

    // Generate HTML
    const html = generateSiteHTML({
      businessName: project.businessName,
      content,
      seo,
      colors: project.colors as SiteColors,
      contact: project.contact as ContactInfo,
      socialMedia: project.socialMedia as SocialMedia | undefined,
      style: project.style as VisualStyle,
    });

    // Generate unique slug
    let slug = generateSlug(project.businessName);
    const existingSlug = await db.generatedSite.findUnique({ where: { slug } });
    if (existingSlug) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }

    // Save generated site
    const generatedSite = await db.generatedSite.create({
      data: {
        projectId: project.id,
        html,
        metadata: { title: seo.title, description: seo.description },
        seo,
        slug,
      },
    });

    // Update project with generated content
    await db.project.update({
      where: { id: projectId },
      data: {
        generatedContent: content as unknown as Record<string, unknown>,
        status: "GENERATED",
      },
    });

    // Log generation
    const duration = Date.now() - startTime;
    await db.generationLog.create({
      data: {
        userId: user.id,
        type: "landing",
        tokens: 2500, // approximate
        model: "gpt-4o",
        duration,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath(`/project/${projectId}`);

    return {
      success: true,
      siteId: generatedSite.id,
      slug: generatedSite.slug,
    };
  } catch (error) {
    // Revert status on failure
    await db.project.update({
      where: { id: projectId },
      data: { status: "DRAFT" },
    });
    throw error;
  }
}

export async function publishSite(projectId: string) {
  const user = await requireAuth();

  const project = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
    include: { generatedSites: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  if (!project || project.generatedSites.length === 0) {
    throw new Error("No hay un sitio generado para publicar");
  }

  const site = project.generatedSites[0]!;

  await db.generatedSite.update({
    where: { id: site.id },
    data: { published: true },
  });

  await db.project.update({
    where: { id: projectId },
    data: { status: "PUBLISHED" },
  });

  revalidatePath("/dashboard");
  return { success: true, slug: site.slug };
}

export async function exportSiteHTML(projectId: string): Promise<string> {
  const user = await requireAuth();

  const project = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
    include: { generatedSites: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  if (!project || project.generatedSites.length === 0) {
    throw new Error("No hay un sitio generado para exportar");
  }

  return project.generatedSites[0]!.html;
}
