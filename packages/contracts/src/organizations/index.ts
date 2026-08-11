import { z } from "zod";

export const CreateOrganizationSchema = z.object({
  name: z.string().min(2, "O nome deve conter no mínimo 2 caracteres."),
  slug: z.string().min(2, "O slug deve conter no mínimo 2 caracteres.").regex(/^[a-z0-9-]+$/, {
    message: "O slug deve conter apenas letras minúsculas, números e hifens."
  }),
  description: z.string().optional(),
  logoUrl: z.string().url("URL do logotipo inválida.").optional().nullable()
});

export type CreateOrganization = z.infer<typeof CreateOrganizationSchema>;

export const UpdateOrganizationSchema = CreateOrganizationSchema.partial();

export type UpdateOrganization = z.infer<typeof UpdateOrganizationSchema>;

export const OrganizationResponseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  logoUrl: z.string().nullable(),
  status: z.enum(["ACTIVE", "SUSPENDED"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type OrganizationResponse = z.infer<typeof OrganizationResponseSchema>;
