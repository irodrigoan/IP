import { IpRepository } from "../repositories/ip-repository.js";

export class GetIpUseCase {
  constructor(private readonly ipRepository: IpRepository) {}

  async execute() {
    return this.ipRepository.get();
  }
}
