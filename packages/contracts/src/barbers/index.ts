import { z } from "zod";

export const CreateBarberSchema = z.object({
  userId: z.string().uuid("ID do usuário inválido.").optional().nullable(),
  name: z.string().min(2, "O nome deve conter no mínimo 2 caracteres."),
  bio: z.string().optional().nullable(),
  avatarUrl: z.string().url("URL de avatar inválida.").optional().nullable(),
  phone: z.string().min(10, "Telefone inválido.").optional().nullable(),
  email: z.string().email("E-mail inválido.").optional().nullable()
});

export type CreateBarber = z.infer<typeof CreateBarberSchema>;

export const UpdateBarberSchema = CreateBarberSchema.partial();

export type UpdateBarber = z.infer<typeof UpdateBarberSchema>;

export const BarberResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  userId: z.string().uuid().nullable(),
  name: z.string(),
  bio: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  rating: z.number(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type BarberResponse = z.infer<typeof BarberResponseSchema>;

export const AssignBarberSchema = z.object({
  barberId: z.string().uuid("ID de barbeiro inválido."),
  unitId: z.string().uuid("ID de unidade inválido."),
  startDate: z.string().datetime("Formato de data de início inválido."),
  endDate: z.string().datetime("Formato de data de encerramento inválido.").optional().nullable()
});

export type AssignBarber = z.infer<typeof AssignBarberSchema>;

export const BarberAssignmentResponseSchema = z.object({
  id: z.string().uuid(),
  barberId: z.string().uuid(),
  unitId: z.string().uuid(),
  startDate: z.string().datetime(),
  endDate: z.string().datetime().nullable(),
  status: z.enum(["ACTIVE", "INACTIVE"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type BarberAssignmentResponse = z.infer<typeof BarberAssignmentResponseSchema>;
