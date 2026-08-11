import { z } from "zod";

export const CreateFeedbackSchema = z.object({
  appointmentId: z.string().uuid("ID de agendamento inválido."),
  rating: z.number().int().min(1, "A nota mínima é 1.").max(5, "A nota máxima é 5."),
  comment: z.string().max(1000, "O comentário deve conter no máximo 1000 caracteres.").optional().nullable()
});

export type CreateFeedback = z.infer<typeof CreateFeedbackSchema>;

export const ModerateFeedbackSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"], {
    message: "Status de moderação inválido."
  })
});

export type ModerateFeedback = z.infer<typeof ModerateFeedbackSchema>;

export const FeedbackResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  customerId: z.string().uuid(),
  appointmentId: z.string().uuid(),
  barberId: z.string().uuid(),
  unitId: z.string().uuid(),
  rating: z.number().int(),
  comment: z.string().nullable(),
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type FeedbackResponse = z.infer<typeof FeedbackResponseSchema>;
