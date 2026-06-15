"use client";

import { useState } from "react";
import { toast } from "sonner";
import { publishSite, exportSiteHTML } from "@/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Globe, Download, Loader2, Check } from "lucide-react";

interface ExportActionsProps {
  projectId: string;
  published: boolean;
  slug?: string;
  canExport: boolean;
  canPublish: boolean;
}

export function ExportActions({
  projectId,
  published,
  slug,
  canExport,
  canPublish,
}: ExportActionsProps) {
  const [isPublishing, setIsPublishing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handlePublish = async () => {
    if (!canPublish) {
      toast.error("Actualiza tu plan para publicar tu sitio");
      return;
    }
    setIsPublishing(true);
    try {
      const result = await publishSite(projectId);
      if (result.success) {
        toast.success(`¡Sitio publicado! Disponible en /api/sites/${result.slug}`);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al publicar");
    } finally {
      setIsPublishing(false);
    }
  };

  const handleExport = async () => {
    if (!canExport) {
      toast.error("Actualiza tu plan para exportar tu sitio");
      return;
    }
    setIsExporting(true);
    try {
      const html = await exportSiteHTML(projectId);
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "landing-page.html";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("Archivo descargado");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al exportar");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Publicar y Exportar</CardTitle>
        <CardDescription>
          Publica tu sitio online o descarga el HTML para alojarlo donde prefieras.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 sm:flex-row">
        <Button
          onClick={handlePublish}
          disabled={isPublishing || published}
          className="flex-1"
        >
          {published ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Publicado
            </>
          ) : isPublishing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Publicando...
            </>
          ) : (
            <>
              <Globe className="mr-2 h-4 w-4" />
              Publicar{!canPublish && " (Pro)"}
            </>
          )}
        </Button>
        <Button
          variant="outline"
          onClick={handleExport}
          disabled={isExporting}
          className="flex-1"
        >
          {isExporting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4" />
          )}
          Descargar HTML{!canExport && " (Pro)"}
        </Button>
      </CardContent>
    </Card>
  );
}
