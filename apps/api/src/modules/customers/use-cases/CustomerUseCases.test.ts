import { describe, it, expect, beforeEach } from "vitest";
import { FakeCustomerRepository } from "../repositories/fakes/FakeCustomerRepository.js";
import { CreateCustomerUseCase } from "./CreateCustomerUseCase.js";
import { GetCustomerUseCase } from "./GetCustomerUseCase.js";
import { TenantContext } from "../../../shared/tenancy/TenantContext.js";
import { ForbiddenError, NotFoundError } from "../../../shared/errors/AppError.js";

describe("Customer Use Cases (Isolated with Fake Repository)", () => {
  let fakeRepo: FakeCustomerRepository;
  let createUseCase: CreateCustomerUseCase;
  let getUseCase: GetCustomerUseCase;
  
  const MOCK_ORG_ID = "org-123";
  const MOCK_ORG_2_ID = "org-999";
  const MOCK_USER_ID = "user-123";

  beforeEach(() => {
    fakeRepo = new FakeCustomerRepository();
    createUseCase = new CreateCustomerUseCase(fakeRepo);
    getUseCase = new GetCustomerUseCase(fakeRepo);
  });

  describe("CreateCustomerUseCase", () => {
    it("should allow an ADMIN to create a customer in their organization", async () => {
      const tenant = new TenantContext(MOCK_USER_ID, "ADMIN", MOCK_ORG_ID);
      const customer = await createUseCase.execute(tenant, {
        name: "Carlos Teste",
        phone: "11999999999"
      });

      expect(customer).toHaveProperty("id");
      expect(customer.organizationId).toBe(MOCK_ORG_ID);
      expect(customer.name).toBe("Carlos Teste");
    });

    it("should deny a CUSTOMER from creating a customer via this generic usecase", async () => {
      const tenant = new TenantContext(MOCK_USER_ID, "CUSTOMER", MOCK_ORG_ID);
      
      await expect(createUseCase.execute(tenant, {
        name: "Hacker",
        phone: "11999999999"
      })).rejects.toThrow("Nível de acesso insuficiente para esta operação.");
    });
  });

  describe("GetCustomerUseCase", () => {
    it("should block a tenant from fetching a customer of another organization (Multi-tenant check)", async () => {
      // Setup customer in Org 1
      const tenantAdmin1 = new TenantContext("admin-1", "ADMIN", MOCK_ORG_ID);
      const customer = await createUseCase.execute(tenantAdmin1, { name: "Carlos" });

      // Admin from Org 2 tries to fetch Customer from Org 1
      const tenantAdmin2 = new TenantContext("admin-2", "ADMIN", MOCK_ORG_2_ID);

      await expect(getUseCase.execute(tenantAdmin2, customer.id)).rejects.toThrow("Cliente não encontrado.");
    });

    it("should prevent a CUSTOMER from viewing another customer's data", async () => {
      // Setup customer
      const tenantAdmin = new TenantContext("admin-1", "ADMIN", MOCK_ORG_ID);
      const targetCustomer = await createUseCase.execute(tenantAdmin, { name: "Alvo", userId: "target-user-id" });

      // Attacker customer tries to fetch
      const attackerTenant = new TenantContext("hacker-id", "CUSTOMER", MOCK_ORG_ID);

      await expect(getUseCase.execute(attackerTenant, targetCustomer.id)).rejects.toThrow("Você só pode acessar os seus próprios dados.");
    });
  });
});
