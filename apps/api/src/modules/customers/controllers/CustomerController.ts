import { FastifyRequest, FastifyReply } from "fastify";
import { PrismaCustomerRepository } from "../repositories/implementations/PrismaCustomerRepository.js";
import { CreateCustomerUseCase } from "../use-cases/CreateCustomerUseCase.js";
import { GetCustomerUseCase } from "../use-cases/GetCustomerUseCase.js";
import { ListCustomersUseCase } from "../use-cases/ListCustomersUseCase.js";
import { UpdateCustomerUseCase } from "../use-cases/UpdateCustomerUseCase.js";
import { DeleteCustomerUseCase } from "../use-cases/DeleteCustomerUseCase.js";
import { 
  CreateCustomerSchema, 
  UpdateCustomerSchema, 
  IdParamSchema, 
  PaginationQuerySchema,
  CustomerResponse
} from "@barbersync/contracts";
import { Customer } from "@barbersync/database";

export class CustomerController {
  private repository = new PrismaCustomerRepository();
  private createUseCase = new CreateCustomerUseCase(this.repository);
  private getUseCase = new GetCustomerUseCase(this.repository);
  private listUseCase = new ListCustomersUseCase(this.repository);
  private updateUseCase = new UpdateCustomerUseCase(this.repository);
  private deleteUseCase = new DeleteCustomerUseCase(this.repository);

  // Map Prisma Model to Contract DTO
  private toDTO(customer: Customer): CustomerResponse {
    return {
      id: customer.id,
      organizationId: customer.organizationId,
      userId: customer.userId,
      name: customer.name,
      phone: customer.phone,
      createdAt: customer.createdAt.toISOString(),
      updatedAt: customer.updatedAt.toISOString(),
    };
  }

  async create(request: FastifyRequest, reply: FastifyReply) {
    const data = CreateCustomerSchema.parse(request.body);
    const customer = await this.createUseCase.execute(request.tenant, data);
    return reply.status(201).send({ success: true, data: this.toDTO(customer) });
  }

  async get(request: FastifyRequest, reply: FastifyReply) {
    const { id } = IdParamSchema.parse(request.params);
    const customer = await this.getUseCase.execute(request.tenant, id);
    return reply.status(200).send({ success: true, data: this.toDTO(customer) });
  }

  async list(request: FastifyRequest, reply: FastifyReply) {
    const query = PaginationQuerySchema.parse(request.query);
    const { data, total } = await this.listUseCase.execute(request.tenant, query);
    
    return reply.status(200).send({
      success: true,
      data: data.map(this.toDTO),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit)
      }
    });
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = IdParamSchema.parse(request.params);
    const data = UpdateCustomerSchema.parse(request.body);
    const customer = await this.updateUseCase.execute(request.tenant, id, data);
    return reply.status(200).send({ success: true, data: this.toDTO(customer) });
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = IdParamSchema.parse(request.params);
    await this.deleteUseCase.execute(request.tenant, id);
    return reply.status(204).send();
  }
}
