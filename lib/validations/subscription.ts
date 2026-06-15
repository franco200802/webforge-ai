import { z } from "zod";

export const subscriptionSchema = z.object({
  plan: z.enum(["PRO", "BUSINESS"]),
  paymentProvider: z.enum(["STRIPE", "MERCADOPAGO"]),
});
