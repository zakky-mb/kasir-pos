import { EmployeeRepository } from '../repositories/employeeRepository';
import bcrypt from 'bcrypt';

export class EmployeeService {
  private repo = new EmployeeRepository();

  async getAll(page: number, limit: number) { return this.repo.findAll(page, limit); }
  async getById(id: string) { return this.repo.findById(id); }
  
  async create(data: any) {
    const hashedPin = await bcrypt.hash(data.pin, 10);
    return this.repo.create({ ...data, pin: hashedPin });
  }

  async update(id: string, data: any) { return this.repo.update(id, data); }
  async delete(id: string) { return this.repo.delete(id); }
}
