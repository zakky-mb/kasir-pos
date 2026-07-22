import { CompanyRepository } from './company.repository';
import { Company } from '../../../generated/prisma/client';

export class CompanyService {
  private repo = new CompanyRepository();
  async getCompany() { return this.repo.findOne(); }
  async updateCompany(id: string, data: any) { return this.repo.update(id, data); }
}
