import { BaseRepository } from './baseRepository';
import { Customer } from '../../generated/prisma/client';

export class CustomerRepository extends BaseRepository<Customer> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().customer);
  }
}
