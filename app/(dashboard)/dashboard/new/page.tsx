import { ProjectForm } from "@/features/projects/components/project-form";

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Nuevo proyecto</h1>
        <p className="text-muted-foreground">
          Completa la información de tu negocio y la IA generará tu landing page.
        </p>
      </div>
      <ProjectForm />
    </div>
  );
}
