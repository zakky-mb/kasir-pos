import { BaseRepository } from './baseRepository';
import { Employee } from '../../generated/prisma/client';

export class EmployeeRepository extends BaseRepository<Employee> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().employee);
  }
}
