import { Customer } from "@barbersync/database";
import { CustomerRepository } from "../repositories/CustomerRepository.js";
import { TenantContext } from "../../../shared/tenancy/TenantContext.js";
import { PaginationQuery } from "@barbersync/contracts";

export class ListCustomersUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(tenant: TenantContext, query: PaginationQuery): Promise<{ data: Customer[]; total: number }> {
    const organizationId = tenant.requireOrganization();
    
    // RBAC: Only EMPLOYEE, ADMIN and SUPER_ADMIN can list customers. 
    // Regular customers cannot list all customers of the organization.
    tenant.requireRole(["EMPLOYEE", "ADMIN", "SUPER_ADMIN"]);

    return this.customerRepository.findMany(organizationId, query.page, query.limit);
  }
}
