import { z } from "zod";

export const CreateJobSchema = z.object({
  title: z.string().min(3, "O título da vaga deve conter no mínimo 3 caracteres."),
  description: z.string().min(10, "A descrição deve conter no mínimo 10 caracteres."),
  requirements: z.string().min(5, "Os requisitos devem conter no mínimo 5 caracteres."),
  benefits: z.string().optional().nullable()
});

export type CreateJob = z.infer<typeof CreateJobSchema>;

export const JobResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  requirements: z.string(),
  benefits: z.string().nullable(),
  status: z.enum(["OPEN", "CLOSED"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type JobResponse = z.infer<typeof JobResponseSchema>;

export const CreateApplicationSchema = z.object({
  candidateName: z.string().min(2, "Seu nome deve conter no mínimo 2 caracteres."),
  candidateEmail: z.string().email("E-mail de contato inválido."),
  candidatePhone: z.string().min(10, "Telefone inválido (mínimo de 10 dígitos)."),
  resumeUrl: z.string().url("URL de portfólio/currículo inválida.").optional().nullable(),
  coverLetter: z.string().max(2000, "A carta de apresentação deve conter no máximo 2000 caracteres.").optional().nullable()
});

export type CreateApplication = z.infer<typeof CreateApplicationSchema>;

export const UpdateApplicationStatusSchema = z.object({
  status: z.enum(["RECEIVED", "REVIEWING", "ACCEPTED", "REJECTED"], {
    message: "Status de candidatura inválido."
  })
});

export type UpdateApplicationStatus = z.infer<typeof UpdateApplicationStatusSchema>;

export const ApplicationResponseSchema = z.object({
  id: z.string().uuid(),
  jobId: z.string().uuid(),
  candidateName: z.string(),
  candidateEmail: z.string(),
  candidatePhone: z.string(),
  resumeUrl: z.string().nullable(),
  coverLetter: z.string().nullable(),
  status: z.enum(["RECEIVED", "REVIEWING", "ACCEPTED", "REJECTED"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type ApplicationResponse = z.infer<typeof ApplicationResponseSchema>;
