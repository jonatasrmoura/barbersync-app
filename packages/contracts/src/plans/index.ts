import { z } from "zod";
import { MoneySchema } from "../common/index.js";

export const CreatePlanSchema = z.object({
  name: z.string().min(2, "O nome do plano deve conter no mínimo 2 caracteres."),
  description: z.string().optional().nullable(),
  price: MoneySchema
});

export type CreatePlan = z.infer<typeof CreatePlanSchema>;

export const PlanResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  price: z.string(), // Decimal as string
  status: z.enum(["ACTIVE", "INACTIVE"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type PlanResponse = z.infer<typeof PlanResponseSchema>;

export const SubscribePlanSchema = z.object({
  customerId: z.string().uuid("ID de cliente inválido."),
  planId: z.string().uuid("ID de plano inválido.")
});

export type SubscribePlan = z.infer<typeof SubscribePlanSchema>;

export const CustomerPlanResponseSchema = z.object({
  id: z.string().uuid(),
  customerId: z.string().uuid(),
  planId: z.string().uuid(),
  startDate: z.string().datetime(),
  nextBillingDate: z.string().datetime(),
  status: z.enum(["ACTIVE", "PAST_DUE", "CANCELLED"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type CustomerPlanResponse = z.infer<typeof CustomerPlanResponseSchema>;
