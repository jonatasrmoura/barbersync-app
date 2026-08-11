import fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import cookie from "@fastify/cookie";
import { HealthCheckResponse } from "@barbersync/contracts";
import { errorHandler } from "./shared/errors/ErrorHandler.js";
import { customerRoutes } from "./modules/customers/routes/customerRoutes.js";
import { env } from "./config/env.js";

const app = fastify({
  logger: env.NODE_ENV !== "test" // Disable logging during tests to keep console clean
});

// Register Plugins
app.register(cors, {
  origin: true, // Allow all for prototype. Adjust for production
  credentials: true
});

app.register(jwt, {
  secret: env.JWT_SECRET,
  cookie: {
    cookieName: "refreshToken",
    signed: false
  }
});

app.register(cookie);

// Global Error Handler
app.setErrorHandler(errorHandler);

// Routes
// 1. Technical Health Check (No Auth)
app.get("/health", async (_request, reply): Promise<HealthCheckResponse> => {
  return reply.status(200).send({
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

// 2. Business Modules (Registered with prefixes)
app.register(customerRoutes, { prefix: "/api/v1/customers" });

export { app };
