import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import fastifyJwt from "@fastify/jwt";
import { env } from "../env.js";

export async function setupAuth(app: FastifyInstance) {
  // Verify-only: tokens are issued by another service; we just validate them
  // with the public key.
  app.register(fastifyJwt, {
    secret: {
      public: Buffer.from(env.JWT_PUBLIC_KEY, "base64"),
    },
  });

  app.decorate(
    "authenticate",
    async (req: FastifyRequest, reply: FastifyReply) => {
      try {
        const { sub } = await req.jwtVerify<{ sub: string }>();
        req.user = { sub };
      } catch {
        return reply.status(401).send({ message: "Unauthorized" });
      }
    },
  );
}
