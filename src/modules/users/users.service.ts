import { UserRepository } from './users.repository';
import bcrypt from 'bcrypt';

export class UserService {
  private repo = new UserRepository();

  async getAllUsers() { return this.repo.findAll(); }
  async getUserById(id: string) { return this.repo.findById(id); }
  
  async createUser(data: any) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    return this.repo.create({ ...data, password: hashedPassword });
  }

  async updateUser(id: string, data: any) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return this.repo.update(id, data);
  }

  async deleteUser(id: string) { return this.repo.delete(id); }
}
