import { z } from "zod";

// UUID Validation Schema
export const IdParamSchema = z.object({
  id: z.string().uuid("ID inválido. Deve ser um UUID válido.")
});

export type IdParam = z.infer<typeof IdParamSchema>;

// Money decimal validation (represented as string to avoid precision issues)
export const MoneySchema = z.string().regex(/^\d+(\.\d{1,2})?$/, {
  message: "O valor monetário deve ser uma representação decimal válida (ex: 65.00)"
});

// Pagination query parameters
export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().positive("Página deve ser maior que 0").default(1),
  limit: z.coerce.number().int().positive("Limite deve ser maior que 0").max(100, "O limite máximo é 100 registros").default(20)
});

export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;

// Pagination metadata schema
export const MetaSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative()
});

export type Meta = z.infer<typeof MetaSchema>;

// Shared API Success Response Wrapper
export function createSuccessResponseSchema<T extends z.ZodTypeAny>(dataSchema: T) {
  return z.object({
    success: z.literal(true),
    data: dataSchema
  });
}

// Shared API Paginated Response Wrapper
export function createPaginatedResponseSchema<T extends z.ZodTypeAny>(dataSchema: T) {
  return z.object({
    success: z.literal(true),
    data: z.array(dataSchema),
    meta: MetaSchema
  });
}

// Shared API Error Details
export const ErrorDetailSchema = z.object({
  field: z.string(),
  message: z.string()
});

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>;

// Shared API Error Response Schema
export const StandardErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.array(ErrorDetailSchema).optional()
  })
});

export type StandardErrorResponse = z.infer<typeof StandardErrorResponseSchema>;

// HealthCheck Response Schema (Required by apps/api foundation)
export const HealthCheckResponseSchema = z.object({
  status: z.string(),
  timestamp: z.string().datetime().optional()
});

export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>;
