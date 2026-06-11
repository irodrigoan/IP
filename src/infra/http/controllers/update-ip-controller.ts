import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { UpdateIpUseCase } from "../../../domain/use-cases/update-ip-use-case.js";

const bodySchema = z.object({
  ip: z.union([z.ipv4(), z.ipv6()]),
});

export class UpdateIpController {
  constructor(private readonly updateIpUseCase: UpdateIpUseCase) {}

  handle = async (request: FastifyRequest, reply: FastifyReply) => {
    const { ip } = bodySchema.parse(request.body);

    const { lastUpdate } = await this.updateIpUseCase.execute({ ip });

    return reply.send({ ip, lastUpdate: lastUpdate.toISOString() });
  };
}
