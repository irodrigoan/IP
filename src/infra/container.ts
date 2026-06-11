import { UpdateIpUseCase } from "../domain/use-cases/update-ip-use-case.js";
import { GetIpUseCase } from "../domain/use-cases/get-ip-use-case.js";
import { InMemoryIpRepository } from "./database/in-memory/in-memory-ip-repository.js";
import { UpdateIpController } from "./http/controllers/update-ip-controller.js";
import { GetIpController } from "./http/controllers/get-ip-controller.js";

const ipRepository = new InMemoryIpRepository();

const updateIpUseCase = new UpdateIpUseCase(ipRepository);
const getIpUseCase = new GetIpUseCase(ipRepository);

export const controllers = {
  updateIpController: new UpdateIpController(updateIpUseCase),
  getIpController: new GetIpController(getIpUseCase),
};
