import { z } from "zod";

export const projectFormSchema = z.object({
  businessName: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede superar 100 caracteres"),
  industry: z
    .string()
    .min(2, "El rubro debe tener al menos 2 caracteres")
    .max(50, "El rubro no puede superar 50 caracteres"),
  description: z
    .string()
    .min(20, "La descripción debe tener al menos 20 caracteres")
    .max(1000, "La descripción no puede superar 1000 caracteres"),
  services: z
    .array(z.string().min(1).max(100))
    .min(1, "Agrega al menos un servicio")
    .max(10, "Máximo 10 servicios"),
  style: z.enum([
    "moderno",
    "minimalista",
    "corporativo",
    "premium",
    "tecnologico",
  ]),
  colors: z.object({
    primary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Color inválido"),
    secondary: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Color inválido"),
    accent: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Color inválido"),
  }),
  contact: z.object({
    phone: z.string().max(20).optional().default(""),
    email: z.string().email("Email inválido").or(z.literal("")),
    address: z.string().max(200).optional().default(""),
  }),
  socialMedia: z
    .object({
      instagram: z.string().max(100).optional().default(""),
      facebook: z.string().max(100).optional().default(""),
      twitter: z.string().max(100).optional().default(""),
      linkedin: z.string().max(100).optional().default(""),
      tiktok: z.string().max(100).optional().default(""),
    })
    .optional(),
});

export type ProjectFormData = z.infer<typeof projectFormSchema>;

export const generateContentSchema = z.object({
  projectId: z.string().cuid(),
});

export const publishSiteSchema = z.object({
  projectId: z.string().cuid(),
  slug: z
    .string()
    .min(3)
    .max(50)
    .regex(/^[a-z0-9-]+$/, "Solo letras minúsculas, números y guiones"),
});
