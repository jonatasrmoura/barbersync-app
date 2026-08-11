import { z } from "zod";

export const CreateCustomerSchema = z.object({
  userId: z.string().uuid("ID do usuário inválido.").optional().nullable(),
  name: z.string().min(2, "O nome deve conter no mínimo 2 caracteres."),
  phone: z.string().min(10, "Telefone inválido (mínimo de 10 dígitos).").optional().nullable()
});

export type CreateCustomer = z.infer<typeof CreateCustomerSchema>;

export const UpdateCustomerSchema = CreateCustomerSchema.partial();

export type UpdateCustomer = z.infer<typeof UpdateCustomerSchema>;

export const CustomerResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  userId: z.string().uuid().nullable(),
  name: z.string(),
  phone: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type CustomerResponse = z.infer<typeof CustomerResponseSchema>;
