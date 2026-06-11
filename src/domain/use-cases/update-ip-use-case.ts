import { IpRepository } from "../repositories/ip-repository.js";

interface UpdateIpRequest {
  ip: string;
}

export class UpdateIpUseCase {
  constructor(private readonly ipRepository: IpRepository) {}

  async execute({ ip }: UpdateIpRequest) {
    return this.ipRepository.save(ip);
  }
}
