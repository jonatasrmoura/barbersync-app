import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { app } from "../../../app.js";
import { prisma } from "@barbersync/database";
import { execSync } from "child_process";
import jwt from "jsonwebtoken";
import crypto from "crypto";

import { CustomerResponse } from "@barbersync/contracts";

const TEST_DATABASE_URL = "postgresql://postgres:postgres_password_local@localhost:5432/barbersync_api_test?schema=public";

describe("Customer HTTP API Integration Tests", () => {
  const MOCK_ORG_A = crypto.randomUUID();
  const MOCK_ORG_B = crypto.randomUUID();

  beforeAll(async () => {
    // Setup isolated test database specifically for API tests
    execSync("pnpm --filter @barbersync/database prisma db push --accept-data-loss", {
      env: { ...process.env, DATABASE_URL: TEST_DATABASE_URL },
      stdio: "ignore"
    });

    // Create the required organizations for Multi-Tenancy tests
    await prisma.organization.createMany({
      data: [
        { id: MOCK_ORG_A, name: "Org A", slug: "org-a-" + crypto.randomUUID() },
        { id: MOCK_ORG_B, name: "Org B", slug: "org-b-" + crypto.randomUUID() }
      ]
    });
  });

  afterAll(async () => {
    await prisma.organization.deleteMany({
      where: { id: { in: [MOCK_ORG_A, MOCK_ORG_B] } }
    });
    await prisma.$disconnect();
    await app.close();
  });

  // Helper to generate a valid signed token for testing
  const signToken = (sub: string, role: string, orgId: string) => {
    return jwt.sign(
      { sub, role, orgId },
      process.env.JWT_SECRET || "development_only_secret_do_not_use_in_production_vertex_123!"
    );
  };

  it("POST /api/v1/customers - should allow ADMIN to create customer", async () => {
    const token = signToken("admin-a", "ADMIN", MOCK_ORG_A);

    const response = await app.inject({
      method: "POST",
      url: "/api/v1/customers",
      headers: { authorization: `Bearer ${token}` },
      payload: { name: "Cliente da Org A", phone: "11999999999" }
    });

    expect(response.statusCode).toBe(201);
    const body = response.json();
    expect(body.success).toBe(true);
    expect(body.data.name).toBe("Cliente da Org A");
    expect(body.data.organizationId).toBe(MOCK_ORG_A);
  });

  it("POST /api/v1/customers - should block requests with invalid payloads (Zod Error)", async () => {
    const token = signToken("admin-a", "ADMIN", MOCK_ORG_A);

    const response = await app.inject({
      method: "POST",
      url: "/api/v1/customers",
      headers: { authorization: `Bearer ${token}` },
      payload: { name: "A" } // Fails Zod validation: min 2 chars
    });

    expect(response.statusCode).toBe(400);
    const body = response.json();
    expect(body.success).toBe(false);
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("GET /api/v1/customers - should return only customers from the authenticated tenant (Multi-tenant isolation)", async () => {
    // 1. Admin A creates a customer
    const tokenA = signToken("admin-a", "ADMIN", MOCK_ORG_A);
    await app.inject({ method: "POST", url: "/api/v1/customers", headers: { authorization: `Bearer ${tokenA}` }, payload: { name: "Customer A" }});

    // 2. Admin B creates a customer
    const tokenB = signToken("admin-b", "ADMIN", MOCK_ORG_B);
    await app.inject({ method: "POST", url: "/api/v1/customers", headers: { authorization: `Bearer ${tokenB}` }, payload: { name: "Customer B" }});

    // 3. Admin A fetches all customers -> Should NOT see Customer B
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/customers",
      headers: { authorization: `Bearer ${tokenA}` }
    });

    expect(response.statusCode).toBe(200);
    const body = response.json();
    expect(body.data.every((c: CustomerResponse) => c.organizationId === MOCK_ORG_A)).toBe(true);
    expect(body.data.some((c: CustomerResponse) => c.name === "Customer B")).toBe(false);
  });
});
