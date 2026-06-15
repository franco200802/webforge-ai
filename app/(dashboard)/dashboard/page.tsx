import Link from "next/link";
import { getProjects } from "@/actions";
import { requireAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/features/projects/components/project-card";
import { Plus, Sparkles } from "lucide-react";

export default async function DashboardPage() {
  const user = await requireAuth();
  const projects = await getProjects();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Gestiona tus landing pages generadas con IA.
          </p>
        </div>
        <Link href="/dashboard/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nuevo proyecto
          </Button>
        </Link>
      </div>

      {/* Projects */}
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16">
          <Sparkles className="h-12 w-12 text-muted-foreground/50" />
          <h3 className="mt-4 text-lg font-semibold">No tenés proyectos aún</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Crea tu primera landing page con IA en minutos.
          </p>
          <Link href="/dashboard/new" className="mt-6">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Crear mi primera landing
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {/* Plan info */}
      <div className="rounded-lg border bg-muted/30 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">
              Plan actual: <span className="text-primary">{user.plan}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              {user.plan === "FREE"
                ? `${projects.length}/1 proyectos usados`
                : "Proyectos ilimitados"}
            </p>
          </div>
          {user.plan === "FREE" && (
            <Link href="/dashboard/billing">
              <Button variant="outline" size="sm">
                Actualizar plan
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
