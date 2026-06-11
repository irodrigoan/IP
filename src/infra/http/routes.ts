import type { FastifyInstance } from "fastify";
import { controllers } from "../container.js";

export async function routes(app: FastifyInstance) {
  // Authenticated (everything under /private requires a valid token)
  app.register(
    async (instance) => {
      instance.addHook("onRequest", app.authenticate);

      instance.post("/ip", controllers.updateIpController.handle);
      instance.get("/ip", controllers.getIpController.handle);
    },
    { prefix: "/private" },
  );
}
