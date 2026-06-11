import {
  IpRepository,
  StoredIp,
} from "../../../domain/repositories/ip-repository.js";

export class InMemoryIpRepository implements IpRepository {
  private stored: StoredIp | null = null;

  async save(ip: string) {
    this.stored = { ip, lastUpdate: new Date() };

    return this.stored;
  }

  async get() {
    return this.stored;
  }
}
