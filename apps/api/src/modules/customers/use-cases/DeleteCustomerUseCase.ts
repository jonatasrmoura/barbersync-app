import { CustomerRepository } from "../repositories/CustomerRepository.js";
import { TenantContext } from "../../../shared/tenancy/TenantContext.js";
import { NotFoundError } from "../../../shared/errors/AppError.js";

export class DeleteCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(tenant: TenantContext, id: string): Promise<void> {
    const organizationId = tenant.requireOrganization();

    const customer = await this.customerRepository.findById(id, organizationId);
    
    if (!customer) {
      throw new NotFoundError("Cliente não encontrado.");
    }

    // RBAC: Customers cannot delete themselves entirely (they can only close their account, which might be a soft delete handled differently)
    // Deleting a customer record entirely from the DB is an admin-level action.
    tenant.requireRole(["ADMIN", "SUPER_ADMIN"]);

    await this.customerRepository.delete(id, organizationId);
  }
}
