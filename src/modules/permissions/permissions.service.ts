import { PermissionRepository } from './permissions.repository';

export class PermissionService {
  private repo = new PermissionRepository();
  async getAll() { return this.repo.findAll(); }
  async create(data: any) { return this.repo.create(data); }
}
