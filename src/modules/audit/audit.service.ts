import { AuditRepository } from './audit.repository';

export class AuditService {
  private repo = new AuditRepository();
  async getLogs() { return this.repo.findAll(); }
}
