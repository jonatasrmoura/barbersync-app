import { z } from "zod";
import { MoneySchema } from "../common/index.js";

export const CreateServiceSchema = z.object({
  name: z.string().min(2, "O nome do serviço deve conter no mínimo 2 caracteres."),
  description: z.string().optional().nullable(),
  price: MoneySchema,
  durationMinutes: z.number().int().positive("A duração deve ser de no mínimo 1 minuto.").max(480, "A duração máxima de um serviço é de 8 horas.")
});

export type CreateService = z.infer<typeof CreateServiceSchema>;

export const UpdateServiceSchema = CreateServiceSchema.partial();

export type UpdateService = z.infer<typeof UpdateServiceSchema>;

export const ServiceResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  price: z.string(), // Decimal returned as string
  durationMinutes: z.number(),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type ServiceResponse = z.infer<typeof ServiceResponseSchema>;
