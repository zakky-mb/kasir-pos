import { BaseRepository } from './baseRepository';
import { Product } from '../../generated/prisma/client';

export class ProductRepository extends BaseRepository<Product> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().product);
  }
}
