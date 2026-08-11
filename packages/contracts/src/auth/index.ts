import { z } from "zod";

export const LoginRequestSchema = z.object({
  email: z.string().email("Formato de e-mail inválido."),
  password: z.string().min(6, "A senha deve conter no mínimo 6 caracteres.")
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const RegisterCustomerSchema = z.object({
  email: z.string().email("Formato de e-mail inválido."),
  password: z.string().min(6, "A senha deve conter no mínimo 6 caracteres."),
  name: z.string().min(2, "O nome deve conter no mínimo 2 caracteres."),
  phone: z.string().min(10, "Telefone inválido (mínimo de 10 dígitos).").optional()
});

export type RegisterCustomer = z.infer<typeof RegisterCustomerSchema>;

export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string().min(1, "O Refresh Token é obrigatório.")
});

export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>;

export const ChangePasswordSchema = z.object({
  oldPassword: z.string().min(1, "A senha antiga é obrigatória."),
  newPassword: z.string().min(6, "A nova senha deve conter no mínimo 6 caracteres.")
});

export type ChangePassword = z.infer<typeof ChangePasswordSchema>;

export const ForgotPasswordSchema = z.object({
  email: z.string().email("Formato de e-mail inválido.")
});

export type ForgotPassword = z.infer<typeof ForgotPasswordSchema>;

// Success authentication response payload DTO
export const AuthResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.string().uuid(),
    email: z.string(),
    role: z.enum(["CUSTOMER", "EMPLOYEE", "ADMIN", "SUPER_ADMIN"]),
    organizationId: z.string().uuid().nullable().optional()
  })
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;
