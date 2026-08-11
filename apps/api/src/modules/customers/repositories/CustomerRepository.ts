import { Customer } from "@barbersync/database";

export interface CreateCustomerData {
  organizationId: string;
  name: string;
  phone?: string | null | undefined;
  userId?: string | null | undefined;
}

export interface UpdateCustomerData {
  name?: string | undefined;
  phone?: string | null | undefined;
}

export interface CustomerRepository {
  create(data: CreateCustomerData): Promise<Customer>;
  findById(id: string, organizationId: string): Promise<Customer | null>;
  findMany(organizationId: string, page: number, limit: number): Promise<{ data: Customer[]; total: number }>;
  update(id: string, organizationId: string, data: UpdateCustomerData): Promise<Customer>;
  delete(id: string, organizationId: string): Promise<void>;
}
