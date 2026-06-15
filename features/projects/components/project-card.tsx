import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Sparkles, Globe, MoreHorizontal } from "lucide-react";

interface ProjectCardProps {
  project: {
    id: string;
    businessName: string;
    industry: string;
    style: string;
    status: string;
    createdAt: Date;
    generatedSites: Array<{
      id: string;
      slug: string;
      published: boolean;
    }>;
  };
}

const STATUS_MAP: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  DRAFT: { label: "Borrador", variant: "secondary" },
  GENERATING: { label: "Generando...", variant: "outline" },
  GENERATED: { label: "Generado", variant: "default" },
  PUBLISHED: { label: "Publicado", variant: "default" },
};

export function ProjectCard({ project }: ProjectCardProps) {
  const status = STATUS_MAP[project.status] ?? STATUS_MAP.DRAFT;
  const site = project.generatedSites[0];

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div>
          <CardTitle className="text-lg">{project.businessName}</CardTitle>
          <p className="text-sm text-muted-foreground">{project.industry}</p>
        </div>
        <Badge variant={status!.variant}>{status!.label}</Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="capitalize">{project.style}</span>
          <span>•</span>
          <span>{new Date(project.createdAt).toLocaleDateString("es-AR")}</span>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Link href={`/dashboard/project/${project.id}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full">
            {project.status === "DRAFT" ? (
              <>
                <Sparkles className="mr-2 h-3 w-3" />
                Generar
              </>
            ) : (
              <>
                <Eye className="mr-2 h-3 w-3" />
                Ver
              </>
            )}
          </Button>
        </Link>
        {site?.published && (
          <Button variant="ghost" size="sm" asChild>
            <a href={`/api/sites/${site.slug}`} target="_blank" rel="noopener noreferrer">
              <Globe className="h-3 w-3" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
