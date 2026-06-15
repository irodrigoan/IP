import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

// The gateway is responsible for authenticating the request (token validation
// happens upstream). It forwards the resolved identity to us via headers:
//   - x-user-id:      the authenticated user's id
//   - x-user-actions: comma-separated list of actions the user is allowed to do
export async function setupAuth(app: FastifyInstance) {
  app.decorate(
    "authenticate",
    async (req: FastifyRequest, reply: FastifyReply) => {
      const id = req.headers["x-user-id"];
      const rawActions = req.headers["x-user-actions"];

      if (typeof id !== "string" || id.length === 0) {
        return reply.status(401).send({ message: "Unauthorized" });
      }

      const actions =
        typeof rawActions === "string"
          ? rawActions
              .split(",")
              .map((action) => action.trim())
              .filter((action) => action.length > 0)
          : [];

      req.user = { id, actions };
    },
  );
}
