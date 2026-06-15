import "fastify";
import type { FastifyReply, FastifyRequest } from "fastify";

declare module "fastify" {
  interface FastifyRequest {
    user: { id: string; actions: string[] };
  }

  interface FastifyInstance {
    isShuttingDown: boolean;
    authenticate(req: FastifyRequest, reply: FastifyReply): Promise<void>;
  }
}
