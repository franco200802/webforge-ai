import { openai } from "@/lib/ai";
import type { ProjectData, GeneratedSEO } from "@/types";

const SEO_SYSTEM_PROMPT = `Eres un experto en SEO y marketing digital.
Tu trabajo es generar metadatos optimizados para posicionamiento en buscadores.
Los textos deben estar en español.
Devuelve SOLO JSON válido, sin markdown ni explicaciones.`;

export async function generateSEO(project: ProjectData): Promise<GeneratedSEO> {
  const userPrompt = `Genera los metadatos SEO para una landing page:

Negocio: ${project.businessName}
Rubro: ${project.industry}
Descripción: ${project.description}
Servicios: ${project.services.join(", ")}

Genera un JSON con esta estructura:
{
  "title": "Title tag optimizado (máximo 60 caracteres)",
  "description": "Meta description (máximo 155 caracteres)",
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "ogTitle": "Título para Open Graph (máximo 60 caracteres)",
  "ogDescription": "Descripción para redes sociales (máximo 155 caracteres)"
}

Las keywords deben ser relevantes para el rubro y la ubicación del negocio.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: SEO_SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.5,
    max_tokens: 500,
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No SEO content generated");
  }

  return JSON.parse(content) as GeneratedSEO;
}
