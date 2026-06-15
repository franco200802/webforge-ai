import { openai } from "@/lib/ai";
import type { ProjectData, GeneratedContent } from "@/types";

const COPYWRITING_SYSTEM_PROMPT = `Eres un copywriter experto en marketing digital y landing pages de alta conversión.
Tu trabajo es generar textos persuasivos, profesionales y orientados a la acción.
Adapta el tono según el estilo visual indicado:
- moderno: fresco, directo, con personalidad
- minimalista: conciso, elegante, sin excesos
- corporativo: formal, confiable, institucional
- premium: exclusivo, sofisticado, aspiracional
- tecnologico: innovador, técnico pero accesible, futurista

IMPORTANTE: Responde SIEMPRE en español. Los textos deben sonar naturales en español latinoamericano.
Devuelve SOLO JSON válido, sin markdown ni explicaciones.`;

export async function generateCopywriting(
  project: ProjectData
): Promise<GeneratedContent> {
  const userPrompt = `Genera el contenido de marketing para una landing page con estos datos:

Negocio: ${project.businessName}
Rubro: ${project.industry}
Descripción: ${project.description}
Servicios: ${project.services.join(", ")}
Estilo visual: ${project.style}

Genera un JSON con esta estructura exacta:
{
  "hero": {
    "title": "Título principal impactante (máximo 8 palabras)",
    "subtitle": "Subtítulo que explique la propuesta de valor (máximo 20 palabras)",
    "cta": "Texto del botón principal (máximo 4 palabras)"
  },
  "benefits": {
    "title": "Título de la sección de beneficios",
    "items": [
      { "title": "Beneficio 1", "description": "Descripción breve", "icon": "shield" },
      { "title": "Beneficio 2", "description": "Descripción breve", "icon": "zap" },
      { "title": "Beneficio 3", "description": "Descripción breve", "icon": "star" }
    ]
  },
  "services": {
    "title": "Título de sección servicios",
    "items": [
      { "name": "Servicio", "description": "Descripción del servicio" }
    ]
  },
  "about": {
    "title": "Título sobre nosotros",
    "description": "Párrafo de 2-3 oraciones sobre la empresa"
  },
  "faq": [
    { "question": "Pregunta frecuente", "answer": "Respuesta clara y concisa" }
  ],
  "cta": {
    "title": "Título de cierre persuasivo",
    "subtitle": "Subtítulo que genere urgencia",
    "buttonText": "Texto del botón"
  },
  "testimonials": [
    { "name": "Nombre", "role": "Cargo/Empresa", "text": "Testimonio breve" }
  ]
}

Genera exactamente 3 beneficios, incluye todos los servicios proporcionados, 4 preguntas FAQ y 3 testimoniales ficticios pero realistas.`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: COPYWRITING_SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.7,
    max_tokens: 2000,
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No content generated from OpenAI");
  }

  return JSON.parse(content) as GeneratedContent;
}
