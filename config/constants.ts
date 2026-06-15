export const APP_CONFIG = {
  name: "WebForge AI",
  description: "Crea landing pages profesionales con inteligencia artificial",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  siteDomain: "webforge.site",
} as const;

export const STYLES = [
  { value: "moderno", label: "Moderno", description: "Fresco y con personalidad" },
  { value: "minimalista", label: "Minimalista", description: "Elegante y conciso" },
  { value: "corporativo", label: "Corporativo", description: "Formal y confiable" },
  { value: "premium", label: "Premium", description: "Exclusivo y sofisticado" },
  { value: "tecnologico", label: "Tecnológico", description: "Innovador y futurista" },
] as const;

export const INDUSTRIES = [
  "Gastronomía",
  "Salud y bienestar",
  "Tecnología",
  "Educación",
  "E-commerce",
  "Servicios profesionales",
  "Inmobiliaria",
  "Fitness",
  "Belleza",
  "Automotriz",
  "Turismo",
  "Consultoría",
  "Marketing",
  "Arquitectura",
  "Fotografía",
  "Otro",
] as const;

export const DEFAULT_COLORS = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  accent: "#06b6d4",
};
