import { RoleRepository } from './roles.repository';

export class RoleService {
  private repo = new RoleRepository();
  async getAll() { return this.repo.findAll(); }
  async create(data: any) { 
    const { permissionIds, ...roleData } = data;
    return this.repo.create(roleData, permissionIds || []); 
  }
}
