"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { projectFormSchema, type ProjectFormData } from "@/lib/validations";
import { createProject } from "@/actions";
import { STYLES, INDUSTRIES, DEFAULT_COLORS } from "@/config/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, X } from "lucide-react";

export function ProjectForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [services, setServices] = useState<string[]>([""]);

  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      businessName: "",
      industry: "",
      description: "",
      services: [],
      style: "moderno",
      colors: DEFAULT_COLORS,
      contact: { phone: "", email: "", address: "" },
      socialMedia: { instagram: "", facebook: "", twitter: "", linkedin: "", tiktok: "" },
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const addService = () => {
    if (services.length < 10) {
      setServices([...services, ""]);
    }
  };

  const removeService = (index: number) => {
    const updated = services.filter((_, i) => i !== index);
    setServices(updated);
    setValue("services", updated.filter(Boolean));
  };

  const updateService = (index: number, value: string) => {
    const updated = [...services];
    updated[index] = value;
    setServices(updated);
    setValue("services", updated.filter(Boolean));
  };

  const onSubmit = async (data: ProjectFormData) => {
    setIsLoading(true);
    try {
      const result = await createProject(data);
      if (result.success) {
        toast.success("Proyecto creado exitosamente");
        router.push(`/dashboard/project/${result.projectId}`);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Error al crear el proyecto");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Business Info */}
      <Card>
        <CardHeader>
          <CardTitle>Información del negocio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="businessName">Nombre del negocio *</Label>
              <Input
                id="businessName"
                placeholder="Mi Empresa"
                {...register("businessName")}
              />
              {errors.businessName && (
                <p className="text-sm text-destructive">{errors.businessName.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Rubro *</Label>
              <Select onValueChange={(value) => setValue("industry", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un rubro" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRIES.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.industry && (
                <p className="text-sm text-destructive">{errors.industry.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción *</Label>
            <Textarea
              id="description"
              placeholder="Describe tu negocio, qué lo hace único y a quién se dirige..."
              rows={4}
              {...register("description")}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Services */}
      <Card>
        <CardHeader>
          <CardTitle>Servicios</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {services.map((service, index) => (
            <div key={index} className="flex gap-2">
              <Input
                placeholder={`Servicio ${index + 1}`}
                value={service}
                onChange={(e) => updateService(index, e.target.value)}
              />
              {services.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeService(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          {services.length < 10 && (
            <Button type="button" variant="outline" size="sm" onClick={addService}>
              <Plus className="mr-2 h-4 w-4" />
              Agregar servicio
            </Button>
          )}
          {errors.services && (
            <p className="text-sm text-destructive">{errors.services.message}</p>
          )}
        </CardContent>
      </Card>

      {/* Style & Colors */}
      <Card>
        <CardHeader>
          <CardTitle>Estilo visual</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Estilo *</Label>
            <Select
              defaultValue="moderno"
              onValueChange={(value) => setValue("style", value as ProjectFormData["style"])}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STYLES.map((style) => (
                  <SelectItem key={style.value} value={style.value}>
                    {style.label} — {style.description}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="colorPrimary">Color primario</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  defaultValue={DEFAULT_COLORS.primary}
                  onChange={(e) => setValue("colors.primary", e.target.value)}
                  className="h-10 w-14 cursor-pointer rounded border"
                />
                <Input
                  defaultValue={DEFAULT_COLORS.primary}
                  {...register("colors.primary")}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="colorSecondary">Color secundario</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  defaultValue={DEFAULT_COLORS.secondary}
                  onChange={(e) => setValue("colors.secondary", e.target.value)}
                  className="h-10 w-14 cursor-pointer rounded border"
                />
                <Input
                  defaultValue={DEFAULT_COLORS.secondary}
                  {...register("colors.secondary")}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="colorAccent">Color de acento</Label>
              <div className="flex gap-2">
                <input
                  type="color"
                  defaultValue={DEFAULT_COLORS.accent}
                  onChange={(e) => setValue("colors.accent", e.target.value)}
                  className="h-10 w-14 cursor-pointer rounded border"
                />
                <Input
                  defaultValue={DEFAULT_COLORS.accent}
                  {...register("colors.accent")}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card>
        <CardHeader>
          <CardTitle>Contacto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                placeholder="+54 11 1234-5678"
                {...register("contact.phone")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="contacto@empresa.com"
                {...register("contact.email")}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Dirección</Label>
            <Input
              id="address"
              placeholder="Av. Corrientes 1234, CABA"
              {...register("contact.address")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Social Media */}
      <Card>
        <CardHeader>
          <CardTitle>Redes sociales (opcional)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="instagram">Instagram</Label>
              <Input
                id="instagram"
                placeholder="https://instagram.com/tunegocio"
                {...register("socialMedia.instagram")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="facebook">Facebook</Label>
              <Input
                id="facebook"
                placeholder="https://facebook.com/tunegocio"
                {...register("socialMedia.facebook")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkedin">LinkedIn</Label>
              <Input
                id="linkedin"
                placeholder="https://linkedin.com/company/tunegocio"
                {...register("socialMedia.linkedin")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tiktok">TikTok</Label>
              <Input
                id="tiktok"
                placeholder="https://tiktok.com/@tunegocio"
                {...register("socialMedia.tiktok")}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Crear proyecto
      </Button>
    </form>
  );
}
