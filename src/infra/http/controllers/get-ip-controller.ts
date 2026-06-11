import type { FastifyReply, FastifyRequest } from "fastify";
import { GetIpUseCase } from "../../../domain/use-cases/get-ip-use-case.js";

export class GetIpController {
  constructor(private readonly getIpUseCase: GetIpUseCase) {}

  handle = async (_request: FastifyRequest, reply: FastifyReply) => {
    const stored = await this.getIpUseCase.execute();

    if (!stored) {
      return reply.status(404).send({ message: "No IP stored yet" });
    }

    return reply.send({
      ip: stored.ip,
      lastUpdate: stored.lastUpdate.toISOString(),
    });
  };
}
