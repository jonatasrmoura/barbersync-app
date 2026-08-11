import { FastifyInstance } from "fastify";
import { CustomerController } from "../controllers/CustomerController.js";
import { verifyJwtAuth } from "../../../shared/auth/authHook.js";

export async function customerRoutes(app: FastifyInstance) {
  const controller = new CustomerController();

  // All customer routes require authentication and Tenant Context
  app.addHook("preHandler", verifyJwtAuth);

  // We map the endpoints to the controller methods
  // Fastify handles the Promise resolution automatically
  app.post("/", controller.create.bind(controller));
  app.get("/:id", controller.get.bind(controller));
  app.get("/", controller.list.bind(controller));
  app.patch("/:id", controller.update.bind(controller));
  app.delete("/:id", controller.delete.bind(controller));
}
