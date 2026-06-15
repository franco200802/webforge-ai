import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { ArrowRight, Sparkles, Zap, Globe, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.indigo.100),white)]" />
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="rounded-full border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
              ✨ Potenciado por inteligencia artificial
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Crea landing pages profesionales{" "}
            <span className="text-primary">en minutos</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Completa un formulario simple, nuestra IA genera textos de marketing, diseño y
            SEO. Tu landing page lista para convertir visitantes en clientes.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button size="lg" className="gap-2">
                Empezar gratis
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg">
                Ver cómo funciona
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t bg-muted/30 py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Todo lo que necesitas para crear tu web
            </h2>
            <p className="mt-4 text-muted-foreground">
              De formulario a sitio web profesional en 3 pasos simples.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
            <FeatureCard
              icon={<Sparkles className="h-6 w-6" />}
              title="IA que escribe por vos"
              description="Genera textos de marketing persuasivos, títulos y CTAs que convierten. Sin necesidad de ser copywriter."
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Listo en minutos"
              description="Completa el formulario y en menos de 30 segundos tu landing page está generada y lista para publicar."
            />
            <FeatureCard
              icon={<Globe className="h-6 w-6" />}
              title="Publicación instantánea"
              description="Publica tu sitio con un clic o descarga el HTML para alojarlo donde prefieras."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">¿Cómo funciona?</h2>
          </div>
          <div className="mx-auto mt-16 grid max-w-4xl gap-8 md:grid-cols-3">
            <StepCard
              number="1"
              title="Completa el formulario"
              description="Nombre, rubro, servicios, colores y estilo. En 2 minutos tenés todo."
            />
            <StepCard
              number="2"
              title="La IA genera tu sitio"
              description="Textos de marketing, diseño, SEO y estructura. Todo automático."
            />
            <StepCard
              number="3"
              title="Publica o descarga"
              description="Publica online al instante o descarga el HTML para usar donde quieras."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t bg-muted/30 py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">Planes simples y transparentes</h2>
            <p className="mt-4 text-muted-foreground">
              Empeza gratis, escala cuando necesites.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
            <PricingCard
              name="Free"
              price="$0"
              description="Para probar la plataforma"
              features={[
                "1 proyecto",
                "3 generaciones/mes",
                "Vista previa",
                "Soporte comunidad",
              ]}
              cta="Empezar gratis"
              href="/sign-up"
            />
            <PricingCard
              name="Pro"
              price="$9"
              period="/mes"
              description="Para profesionales y freelancers"
              features={[
                "Proyectos ilimitados",
                "50 generaciones/mes",
                "Exportar HTML",
                "Publicar en subdominio",
                "Templates premium",
                "Soporte por email",
              ]}
              cta="Empezar con Pro"
              href="/sign-up"
              highlighted
            />
            <PricingCard
              name="Business"
              price="$29"
              period="/mes"
              description="Para agencias y empresas"
              features={[
                "Todo de Pro",
                "Generaciones ilimitadas",
                "Dominio personalizado",
                "Analytics avanzados",
                "Soporte prioritario",
                "White-label",
              ]}
              cta="Contactar ventas"
              href="/sign-up"
            />
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Precios en USD. Para Argentina: Free $0 / Pro $4.999/mes / Business $14.999/mes
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">W</span>
            </div>
            <span className="font-bold">WebForge AI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} WebForge AI. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6 transition-shadow hover:shadow-md">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function StepCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
        {number}
      </div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  href,
  highlighted,
}: {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border p-8 ${
        highlighted ? "border-primary bg-primary/5 shadow-lg" : "bg-card"
      }`}
    >
      {highlighted && (
        <div className="mb-4 inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
          Más popular
        </div>
      )}
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <div className="mt-4">
        <span className="text-4xl font-bold">{price}</span>
        {period && <span className="text-muted-foreground">{period}</span>}
      </div>
      <ul className="mt-6 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm">
            <Shield className="h-4 w-4 text-primary" />
            {feature}
          </li>
        ))}
      </ul>
      <Link href={href} className="mt-8 block">
        <Button
          className="w-full"
          variant={highlighted ? "default" : "outline"}
        >
          {cta}
        </Button>
      </Link>
    </div>
  );
}
