import { BaseRepository } from './baseRepository';
import { Unit } from '../../generated/prisma/client';

export class UnitRepository extends BaseRepository<Unit> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().unit);
  }
}
