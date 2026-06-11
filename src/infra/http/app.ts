import fastify from "fastify";
import { setupAuth } from "./auth.js";
import { routes } from "./routes.js";
import { env } from "../env.js";
import { errorHandler } from "./error-handler.js";

const isDev = env.NODE_ENV !== "production";

export const app = fastify({
  logger: {
    level: isDev ? "debug" : "info",
  },
  connectionTimeout: 30_000,
  requestTimeout: 25_000,
});

app.decorate("isShuttingDown", false);

app.addHook("onRequest", async (_req, reply) => {
  if (app.isShuttingDown) {
    return reply.status(503).send({ status: "Unavailable" });
  }
});

setupAuth(app);
app.register(routes);
app.setErrorHandler(errorHandler);

app.setNotFoundHandler((request, reply) => {
  return reply.status(404).send({
    message: `Route ${request.method} ${request.url} not found`,
  });
});
