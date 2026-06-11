export interface StoredIp {
  ip: string;
  lastUpdate: Date;
}

export interface IpRepository {
  save(ip: string): Promise<StoredIp>;
  get(): Promise<StoredIp | null>;
}
