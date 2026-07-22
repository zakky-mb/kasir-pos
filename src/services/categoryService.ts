import { CategoryRepository } from '../repositories/categoryRepository';

export class CategoryService {
  private repo = new CategoryRepository();

  async getAll(page: number, limit: number) { return this.repo.findAll(page, limit); }
  async getById(id: string) { return this.repo.findById(id); }
  async create(data: any) { return this.repo.create(data); }
  async update(id: string, data: any) { return this.repo.update(id, data); }
  async delete(id: string) { return this.repo.delete(id); }
}
