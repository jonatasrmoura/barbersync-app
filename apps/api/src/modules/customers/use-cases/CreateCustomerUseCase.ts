import { Customer } from "@barbersync/database";
import { CustomerRepository } from "../repositories/CustomerRepository.js";
import { TenantContext } from "../../../shared/tenancy/TenantContext.js";
import { CreateCustomer } from "@barbersync/contracts";

export class CreateCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(tenant: TenantContext, data: CreateCustomer): Promise<Customer> {
    const organizationId = tenant.requireOrganization();
    
    // RBAC: Only EMPLOYEE, ADMIN, and SUPER_ADMIN can create a walk-in or new customer account.
    // CUSTOMER role typically shouldn't be hitting this generic POST /customers, 
    // but rather POST /auth/register or specific /me endpoints.
    tenant.requireRole(["EMPLOYEE", "ADMIN", "SUPER_ADMIN"]);

    return this.customerRepository.create({
      organizationId,
      name: data.name,
      phone: data.phone,
      userId: data.userId
    });
  }
}
