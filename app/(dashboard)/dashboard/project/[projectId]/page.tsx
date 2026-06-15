import { notFound } from "next/navigation";
import { getProject } from "@/actions";
import { requireAuth } from "@/lib/auth";
import { PLAN_LIMITS } from "@/config/plans";
import { GenerateButton } from "@/features/generator/components/generate-button";
import { SitePreview } from "@/features/preview/components/site-preview";
import { ExportActions } from "@/features/export/components/export-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ProjectPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const user = await requireAuth();

  let project;
  try {
    project = await getProject(projectId);
  } catch {
    notFound();
  }

  const site = project.generatedSites[0];
  const limits = PLAN_LIMITS[user.plan];

  return (
    <div className="space-y-6">
      {/* Back button + header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{project.businessName}</h1>
            <Badge variant={project.status === "PUBLISHED" ? "default" : "secondary"}>
              {project.status === "DRAFT" && "Borrador"}
              {project.status === "GENERATING" && "Generando..."}
              {project.status === "GENERATED" && "Generado"}
              {project.status === "PUBLISHED" && "Publicado"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {project.industry} • Estilo {project.style}
          </p>
        </div>
      </div>

      {/* Project details */}
      <Card>
        <CardHeader>
          <CardTitle>Detalles del proyecto</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4 md:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Descripción</dt>
              <dd className="mt-1 text-sm">{project.description}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted-foreground">Servicios</dt>
              <dd className="mt-1 flex flex-wrap gap-1">
                {(project.services as string[]).map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Generate button (only if not yet generated) */}
      <GenerateButton projectId={project.id} status={project.status} />

      {/* Preview (if generated) */}
      {site && (
        <>
          <SitePreview
            html={site.html}
            slug={site.slug}
            published={site.published}
          />
          <ExportActions
            projectId={project.id}
            published={site.published}
            slug={site.slug}
            canExport={limits.canExport}
            canPublish={limits.canPublish}
          />
        </>
      )}
    </div>
  );
}
