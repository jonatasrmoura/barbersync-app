import { z } from "zod";

export const CreateAppointmentSchema = z.object({
  unitId: z.string().uuid("Unidade inválida."),
  customerId: z.string().uuid("Cliente inválido."),
  barberId: z.string().uuid("Barbeiro inválido."),
  serviceId: z.string().uuid("Serviço inválido."),
  startAt: z.string().datetime({ message: "O horário de início deve estar no formato ISO 8601." }),
  notes: z.string().max(500, "As observações não devem ultrapassar 500 caracteres.").optional().nullable()
});

export type CreateAppointment = z.infer<typeof CreateAppointmentSchema>;

export const UpdateAppointmentSchema = CreateAppointmentSchema.partial();

export type UpdateAppointment = z.infer<typeof UpdateAppointmentSchema>;

export const AppointmentResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  customerId: z.string().uuid(),
  barberId: z.string().uuid(),
  unitId: z.string().uuid(),
  serviceId: z.string().uuid(),
  startAt: z.string().datetime(),
  endAt: z.string().datetime(),
  status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"]),
  notes: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type AppointmentResponse = z.infer<typeof AppointmentResponseSchema>;

export const ChangeAppointmentStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"], {
    message: "Status de agendamento inválido."
  })
});

export type ChangeAppointmentStatus = z.infer<typeof ChangeAppointmentStatusSchema>;
