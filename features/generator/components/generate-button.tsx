"use client";

import { useState } from "react";
import { toast } from "sonner";
import { generateSiteContent } from "@/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, Eye, Download, Globe } from "lucide-react";

interface GenerateButtonProps {
  projectId: string;
  status: string;
  onGenerated?: () => void;
}

export function GenerateButton({ projectId, status, onGenerated }: GenerateButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateSiteContent(projectId);
      if (result.success) {
        toast.success("¡Sitio generado exitosamente!");
        onGenerated?.();
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al generar el sitio");
    } finally {
      setIsGenerating(false);
    }
  };

  if (status === "GENERATING") {
    return (
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">
              Generando tu landing page con IA...
            </p>
            <p className="text-xs text-muted-foreground">Esto puede tardar 10-20 segundos</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (status === "GENERATED" || status === "PUBLISHED") {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Generar Landing Page
        </CardTitle>
        <CardDescription>
          La IA generará textos de marketing, estructura, diseño y SEO basándose en la
          información de tu proyecto.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={handleGenerate}
          disabled={isGenerating}
          size="lg"
          className="w-full"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generando...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generar con IA
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
