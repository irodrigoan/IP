import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";

export function errorHandler(
  error: FastifyError,
  _request: FastifyRequest,
  reply: FastifyReply,
) {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: "Validation failed",
      errors: error.issues.map((issue) => ({
        path: issue.path.length ? issue.path.join(".") : "body",
        message: issue.message,
      })),
    });
  }

  reply.log.error(error);
  return reply.status(500).send({ message: "Internal server error" });
}
