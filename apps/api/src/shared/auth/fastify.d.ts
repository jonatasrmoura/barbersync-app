import "@fastify/jwt";
import "fastify";
import { TenantContext } from "../tenancy/TenantContext.js";

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      sub: string;
      email: string;
      role: "CUSTOMER" | "EMPLOYEE" | "ADMIN" | "SUPER_ADMIN";
      orgId?: string;
    };
    user: {
      sub: string;
      email: string;
      role: "CUSTOMER" | "EMPLOYEE" | "ADMIN" | "SUPER_ADMIN";
      orgId?: string;
    };
  }
}

declare module "fastify" {
  interface FastifyRequest {
    tenant: TenantContext;
  }
}
