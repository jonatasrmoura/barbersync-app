import { z } from "zod";
import { MoneySchema } from "../common/index.js";

export const CreatePackageItemSchema = z.object({
  serviceId: z.string().uuid("ID de serviço inválido."),
  quantity: z.number().int().positive("A quantidade deve ser maior que 0.")
});

export type CreatePackageItem = z.infer<typeof CreatePackageItemSchema>;

export const CreatePackageSchema = z.object({
  name: z.string().min(2, "O nome do pacote deve conter no mínimo 2 caracteres."),
  description: z.string().optional().nullable(),
  price: MoneySchema,
  durationDays: z.number().int().positive("A validade em dias deve ser positiva."),
  items: z.array(CreatePackageItemSchema).min(1, "O pacote deve incluir pelo menos um serviço.")
});

export type CreatePackage = z.infer<typeof CreatePackageSchema>;

export const PackageItemResponseSchema = z.object({
  id: z.string().uuid(),
  packageId: z.string().uuid(),
  serviceId: z.string().uuid(),
  quantity: z.number(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type PackageItemResponse = z.infer<typeof PackageItemResponseSchema>;

export const PackageResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  price: z.string(), // Decimal as string
  durationDays: z.number(),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  packageItems: z.array(PackageItemResponseSchema).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type PackageResponse = z.infer<typeof PackageResponseSchema>;
export type PackageItem = z.infer<typeof CreatePackageItemSchema>;
