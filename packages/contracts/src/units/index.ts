import { z } from "zod";

export const TimeRangeSchema = z.object({
  start: z.string().regex(/^([0-1]\d|2[0-3]):[0-5]\d$/, "Formato esperado: HH:MM"),
  end: z.string().regex(/^([0-1]\d|2[0-3]):[0-5]\d$/, "Formato esperado: HH:MM")
});

export type TimeRange = z.infer<typeof TimeRangeSchema>;

export const OpeningHoursSchema = z.object({
  monday: TimeRangeSchema.nullable().default(null),
  tuesday: TimeRangeSchema.nullable().default(null),
  wednesday: TimeRangeSchema.nullable().default(null),
  thursday: TimeRangeSchema.nullable().default(null),
  friday: TimeRangeSchema.nullable().default(null),
  saturday: TimeRangeSchema.nullable().default(null),
  sunday: TimeRangeSchema.nullable().default(null)
});

export type OpeningHours = z.infer<typeof OpeningHoursSchema>;

export const CreateUnitSchema = z.object({
  name: z.string().min(2, "O nome deve conter no mínimo 2 caracteres."),
  description: z.string().optional().nullable(),
  address: z.string().min(3, "O endereço é obrigatório."),
  number: z.string().min(1, "O número é obrigatório."),
  complement: z.string().optional().nullable(),
  neighborhood: z.string().min(2, "O bairro é obrigatório."),
  city: z.string().min(2, "A cidade é obrigatória."),
  state: z.string().length(2, "O estado deve conter exatamente 2 caracteres (UF)."),
  postalCode: z.string().regex(/^\d{5}-\d{3}$/, "Formato de CEP esperado: 00000-000"),
  latitude: z.number().optional().nullable(),
  longitude: z.number().optional().nullable(),
  phone: z.string().min(10, "Telefone inválido (mínimo de 10 dígitos)."),
  openingHours: OpeningHoursSchema
});

export type CreateUnit = z.infer<typeof CreateUnitSchema>;

export const UpdateUnitSchema = CreateUnitSchema.partial();

export type UpdateUnit = z.infer<typeof UpdateUnitSchema>;

export const UnitResponseSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  address: z.string(),
  number: z.string(),
  complement: z.string().nullable(),
  neighborhood: z.string(),
  city: z.string(),
  state: z.string(),
  postalCode: z.string(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  phone: z.string(),
  openingHours: OpeningHoursSchema,
  status: z.enum(["ACTIVE", "INACTIVE"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export type UnitResponse = z.infer<typeof UnitResponseSchema>;
