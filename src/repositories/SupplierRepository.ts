import { BaseRepository } from './baseRepository';
import { Supplier } from '../../generated/prisma/client';

export class SupplierRepository extends BaseRepository<Supplier> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().supplier);
  }
}
