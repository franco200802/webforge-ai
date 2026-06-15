"use server";

import { db } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { projectFormSchema } from "@/lib/validations";
import { canCreateProject } from "@/config/plans";
import { generateSlug } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import type { ProjectFormData } from "@/lib/validations";

export async function createProject(data: ProjectFormData) {
  const user = await requireAuth();

  // Validate input
  const validated = projectFormSchema.parse(data);

  // Check plan limits
  const projectCount = await db.project.count({
    where: { userId: user.id },
  });

  if (!canCreateProject(user.plan, projectCount)) {
    throw new Error(
      "Has alcanzado el límite de proyectos de tu plan. Actualiza tu plan para crear más."
    );
  }

  const project = await db.project.create({
    data: {
      userId: user.id,
      businessName: validated.businessName,
      industry: validated.industry,
      description: validated.description,
      style: validated.style,
      colors: validated.colors,
      services: validated.services,
      contact: validated.contact,
      socialMedia: validated.socialMedia ?? {},
      status: "DRAFT",
    },
  });

  revalidatePath("/dashboard");
  return { success: true, projectId: project.id };
}

export async function deleteProject(projectId: string) {
  const user = await requireAuth();

  const project = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
  });

  if (!project) {
    throw new Error("Proyecto no encontrado");
  }

  await db.project.delete({ where: { id: projectId } });

  revalidatePath("/dashboard");
  return { success: true };
}

export async function getProjects() {
  const user = await requireAuth();

  const projects = await db.project.findMany({
    where: { userId: user.id },
    include: {
      generatedSites: {
        select: { id: true, slug: true, published: true },
        take: 1,
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return projects;
}

export async function getProject(projectId: string) {
  const user = await requireAuth();

  const project = await db.project.findFirst({
    where: { id: projectId, userId: user.id },
    include: {
      generatedSites: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });

  if (!project) {
    throw new Error("Proyecto no encontrado");
  }

  return project;
}
