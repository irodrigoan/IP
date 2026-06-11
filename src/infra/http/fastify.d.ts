import "fastify";
import "@fastify/jwt";
import type { FastifyReply, FastifyRequest } from "fastify";

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: { sub: string };
    user: { sub: string };
  }
}

declare module "fastify" {
  interface FastifyInstance {
    isShuttingDown: boolean;
    authenticate(req: FastifyRequest, reply: FastifyReply): Promise<void>;
  }
}
