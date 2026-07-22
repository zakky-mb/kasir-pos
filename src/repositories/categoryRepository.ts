import { BaseRepository } from './baseRepository';
import { Category } from '../../generated/prisma/client';

export class CategoryRepository extends BaseRepository<Category> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().category);
  }
}
