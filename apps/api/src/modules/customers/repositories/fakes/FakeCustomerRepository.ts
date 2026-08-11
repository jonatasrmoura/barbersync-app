import { Customer } from "@barbersync/database";
import { CreateCustomerData, CustomerRepository, UpdateCustomerData } from "../CustomerRepository.js";
import { NotFoundError } from "../../../../shared/errors/AppError.js";
import crypto from "crypto";

export class FakeCustomerRepository implements CustomerRepository {
  private customers: Customer[] = [];

  async create(data: CreateCustomerData): Promise<Customer> {
    const customer: Customer = {
      id: crypto.randomUUID(),
      organizationId: data.organizationId,
      userId: data.userId || null,
      name: data.name,
      phone: data.phone || null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null
    };

    this.customers.push(customer);
    return customer;
  }

  async findById(id: string, organizationId: string): Promise<Customer | null> {
    const customer = this.customers.find((c) => c.id === id && c.organizationId === organizationId);
    return customer || null;
  }

  async findMany(organizationId: string, page: number, limit: number): Promise<{ data: Customer[]; total: number }> {
    const orgCustomers = this.customers.filter((c) => c.organizationId === organizationId);
    const start = (page - 1) * limit;
    const paginatedData = orgCustomers.slice(start, start + limit);

    return {
      data: paginatedData,
      total: orgCustomers.length
    };
  }

  async update(id: string, organizationId: string, data: UpdateCustomerData): Promise<Customer> {
    const index = this.customers.findIndex((c) => c.id === id && c.organizationId === organizationId);

    if (index === -1) {
      throw new NotFoundError("Cliente não encontrado.");
    }

    const customer = this.customers[index];
    
    if (!customer) {
      throw new NotFoundError("Cliente não encontrado.");
    }

    const updatedCustomer: Customer = {
      ...customer,
      name: data.name !== undefined ? data.name : customer.name,
      phone: data.phone !== undefined ? data.phone : customer.phone,
      updatedAt: new Date()
    };

    this.customers[index] = updatedCustomer;
    return updatedCustomer;
  }

  async delete(id: string, organizationId: string): Promise<void> {
    this.customers = this.customers.filter((c) => !(c.id === id && c.organizationId === organizationId));
  }
}
