import { FastifyReply, FastifyRequest } from "fastify";
import { UnauthorizedError } from "../errors/AppError.js";
import { TenantContext } from "../tenancy/TenantContext.js";

export async function verifyJwtAuth(request: FastifyRequest, _reply: FastifyReply) {
  try {
    await request.jwtVerify();
    
    // If successful, request.user is populated by @fastify/jwt
    request.tenant = new TenantContext(
      request.user.sub,
      request.user.role,
      request.user.orgId
    );
  } catch (err) {
    throw new UnauthorizedError("Token JWT ausente, inválido ou expirado.");
  }
}
