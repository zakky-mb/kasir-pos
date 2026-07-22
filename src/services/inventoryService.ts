import { prisma } from '../lib/prisma';
import { InventoryRepository } from '../repositories/inventoryRepository';

export class InventoryService {
  private prisma = prisma;
  private repo = new InventoryRepository();

  async adjustStock(productId: string, quantity: number, type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'TRANSFER' | 'SALE', reason?: string) {
    return await this.prisma.$transaction(async (tx: any) => {
      const product = await tx.product.findUnique({ where: { id: productId } });
      if (!product) throw new Error('Product not found');

      const prevStock = product.stock;
      const newStock = prevStock + quantity;

      await tx.product.update({
        where: { id: productId },
        data: { stock: newStock }
      });

      await this.repo.createMovement({
        productId,
        type,
        quantity,
        prevStock,
        newStock
      }, tx);

      if (type === 'ADJUSTMENT' && reason) {
        await this.repo.createAdjustment({ reason }, tx);
      }
      
      return { newStock };
    });
  }
}
