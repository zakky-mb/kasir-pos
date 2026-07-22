import { prisma } from '../lib/prisma';

export class InventoryRepository {
  async createMovement(data: any, tx?: any) {
    const client = tx || prisma;
    return client.inventoryMovement.create({ data });
  }

  async createAdjustment(data: any, tx?: any) {
    const client = tx || prisma;
    return client.stockAdjustment.create({ data });
  }

  async createTransfer(data: any, tx?: any) {
    const client = tx || prisma;
    return client.stockTransfer.create({ data });
  }

  async createOpname(data: any, tx?: any) {
    const client = tx || prisma;
    return client.stockOpname.create({ data });
  }

  async createPurchaseReceiving(data: any, tx?: any) {
    const client = tx || prisma;
    return client.purchaseReceiving.create({ data });
  }
}
