import { requireAuth } from "@/lib/auth";
import { PLAN_LIMITS } from "@/config/plans";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check } from "lucide-react";

export default async function BillingPage() {
  const user = await requireAuth();
  const currentPlan = user.plan;

  const plans = [
    {
      name: "FREE" as const,
      label: "Free",
      priceUSD: "$0",
      priceAR: "$0",
      features: ["1 proyecto", "3 generaciones/mes", "Vista previa"],
    },
    {
      name: "PRO" as const,
      label: "Pro",
      priceUSD: "$9/mes",
      priceAR: "$4.999/mes",
      features: [
        "Proyectos ilimitados",
        "50 generaciones/mes",
        "Exportar HTML",
        "Publicar en subdominio",
        "Templates premium",
      ],
    },
    {
      name: "BUSINESS" as const,
      label: "Business",
      priceUSD: "$29/mes",
      priceAR: "$14.999/mes",
      features: [
        "Todo de Pro",
        "Generaciones ilimitadas",
        "Dominio personalizado",
        "Analytics avanzados",
        "Soporte prioritario",
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Plan y facturación</h1>
        <p className="text-muted-foreground">
          Tu plan actual:{" "}
          <span className="font-medium text-primary">{currentPlan}</span>
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.name === currentPlan ? "border-primary" : ""}
          >
            <CardHeader>
              <CardTitle>{plan.label}</CardTitle>
              <CardDescription>
                <span className="text-2xl font-bold text-foreground">
                  {plan.priceUSD}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {plan.name === currentPlan ? (
                  <Button variant="outline" className="w-full" disabled>
                    Plan actual
                  </Button>
                ) : (
                  <Button className="w-full">
                    {plan.name === "FREE" ? "Downgrade" : "Upgrade"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
