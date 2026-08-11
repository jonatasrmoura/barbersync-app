import { Customer } from "@barbersync/database";
import { CustomerRepository } from "../repositories/CustomerRepository.js";
import { TenantContext } from "../../../shared/tenancy/TenantContext.js";
import { UpdateCustomer } from "@barbersync/contracts";
import { ForbiddenError, NotFoundError } from "../../../shared/errors/AppError.js";

export class UpdateCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(tenant: TenantContext, id: string, data: UpdateCustomer): Promise<Customer> {
    const organizationId = tenant.requireOrganization();

    // Verify existence and fetch to check ownership
    const customer = await this.customerRepository.findById(id, organizationId);
    
    if (!customer) {
      throw new NotFoundError("Cliente não encontrado.");
    }

    // RBAC
    if (tenant.role === "CUSTOMER" && customer.userId !== tenant.userId) {
      throw new ForbiddenError("Você não tem permissão para alterar os dados deste cliente.");
    }

    return this.customerRepository.update(id, organizationId, data);
  }
}
