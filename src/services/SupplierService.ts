import { SupplierRepository } from '../repositories/SupplierRepository';

export class SupplierService {
  private repo = new SupplierRepository();

  async getAll(page: number, limit: number) { return this.repo.findAll(page, limit); }
  async getById(id: string) { return this.repo.findById(id); }
  async create(data: any) { return this.repo.create(data); }
  async update(id: string, data: any) { return this.repo.update(id, data); }
  async delete(id: string) { return this.repo.delete(id); }
}
