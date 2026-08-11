import { Customer } from "@barbersync/database";
import { CustomerRepository } from "../repositories/CustomerRepository.js";
import { TenantContext } from "../../../shared/tenancy/TenantContext.js";
import { NotFoundError, ForbiddenError } from "../../../shared/errors/AppError.js";

export class GetCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(tenant: TenantContext, id: string): Promise<Customer> {
    const organizationId = tenant.requireOrganization();

    const customer = await this.customerRepository.findById(id, organizationId);

    if (!customer) {
      throw new NotFoundError("Cliente não encontrado.");
    }

    // RBAC: If the caller is a CUSTOMER, they can only fetch their own data.
    if (tenant.role === "CUSTOMER" && customer.userId !== tenant.userId) {
      throw new ForbiddenError("Você só pode acessar os seus próprios dados.");
    }

    return customer;
  }
}
