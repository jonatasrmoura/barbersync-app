import { Customer } from "@barbersync/database";
import { prisma } from "@barbersync/database";
import { CreateCustomerData, CustomerRepository, UpdateCustomerData } from "../CustomerRepository.js";
import { NotFoundError } from "../../../../shared/errors/AppError.js";

export class PrismaCustomerRepository implements CustomerRepository {
  async create(data: CreateCustomerData): Promise<Customer> {
    return prisma.customer.create({
      data: {
        organizationId: data.organizationId,
        name: data.name,
        phone: data.phone !== undefined ? data.phone : null,
        userId: data.userId !== undefined ? data.userId : null
      }
    });
  }

  async findById(id: string, organizationId: string): Promise<Customer | null> {
    return prisma.customer.findFirst({
      where: {
        id,
        organizationId
      }
    });
  }

  async findMany(organizationId: string, page: number, limit: number): Promise<{ data: Customer[]; total: number }> {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      prisma.customer.findMany({
        where: { organizationId },
        skip,
        take: limit,
        orderBy: { createdAt: "desc" }
      }),
      prisma.customer.count({
        where: { organizationId }
      })
    ]);

    return { data, total };
  }

  async update(id: string, organizationId: string, data: UpdateCustomerData): Promise<Customer> {
    const existingCustomer = await this.findById(id, organizationId);

    if (!existingCustomer) {
      throw new NotFoundError("Cliente não encontrado.");
    }

    const updateData: any = {};
    if (data.name !== undefined) updateData.name = data.name;
    if (data.phone !== undefined) updateData.phone = data.phone;

    return prisma.customer.update({
      where: { id: existingCustomer.id },
      data: updateData
    });
  }

  async delete(id: string, organizationId: string): Promise<void> {
    await prisma.customer.deleteMany({
      where: {
        id,
        organizationId
      }
    });
  }
}
