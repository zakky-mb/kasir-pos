import { BaseRepository } from './baseRepository';
import { Outlet } from '../../generated/prisma/client';

export class OutletRepository extends BaseRepository<Outlet> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().outlet);
  }
}
