"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Monitor, Smartphone, Tablet, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface SitePreviewProps {
  html: string;
  slug: string;
  published: boolean;
}

type ViewportSize = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTHS: Record<ViewportSize, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
};

export function SitePreview({ html, slug, published }: SitePreviewProps) {
  const [viewport, setViewport] = useState<ViewportSize>("desktop");

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Vista previa</CardTitle>
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border p-1">
              <Button
                variant={viewport === "desktop" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewport("desktop")}
              >
                <Monitor className="h-4 w-4" />
              </Button>
              <Button
                variant={viewport === "tablet" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewport("tablet")}
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                variant={viewport === "mobile" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewport("mobile")}
              >
                <Smartphone className="h-4 w-4" />
              </Button>
            </div>
            {published && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={`/api/sites/${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Ver sitio
                </a>
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "mx-auto overflow-hidden rounded-lg border bg-white transition-all duration-300",
            viewport === "desktop" && "w-full",
            viewport === "tablet" && "w-[768px]",
            viewport === "mobile" && "w-[375px]"
          )}
        >
          <iframe
            srcDoc={html}
            className="h-[600px] w-full"
            sandbox="allow-same-origin"
            title="Site preview"
          />
        </div>
      </CardContent>
    </Card>
  );
}
