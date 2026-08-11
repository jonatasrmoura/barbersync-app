import { ForbiddenError } from "../errors/AppError.js";

export class TenantContext {
  constructor(
    public readonly userId: string,
    public readonly role: "CUSTOMER" | "EMPLOYEE" | "ADMIN" | "SUPER_ADMIN",
    public readonly organizationId?: string
  ) {}

  /**
   * Asserts that the current user belongs to an organization.
   * Throws ForbiddenError if the context lacks an organizationId (unless Super Admin).
   */
  requireOrganization(): string {
    if (this.role === "SUPER_ADMIN") {
      // Super admins might need an explicit orgId passed down or can bypass,
      // but typically we should force them to specify which org they are acting upon.
      // For now, if they don't have one in context, we throw.
      if (!this.organizationId) {
        throw new ForbiddenError("Ação requer um contexto de organização (Tenant ID).");
      }
      return this.organizationId;
    }

    if (!this.organizationId) {
      throw new ForbiddenError("Usuário não possui vínculo com uma organização ativa.");
    }
    
    return this.organizationId;
  }

  /**
   * Checks if the user has the required role.
   */
  requireRole(allowedRoles: Array<"CUSTOMER" | "EMPLOYEE" | "ADMIN" | "SUPER_ADMIN">) {
    if (!allowedRoles.includes(this.role) && this.role !== "SUPER_ADMIN") {
      throw new ForbiddenError("Nível de acesso insuficiente para esta operação.");
    }
  }
}
