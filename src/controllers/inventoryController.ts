import { Request, Response } from 'express';
import { InventoryService } from '../services/inventoryService';
import { inventoryAdjustmentSchema } from '../schemas/inventorySchema';

export class InventoryController {
  private service = new InventoryService();

  adjustStock = async (req: Request, res: Response) => {
    try {
      const validatedData = inventoryAdjustmentSchema.parse(req.body);
      const result = await this.service.adjustStock(
        validatedData.productId,
        validatedData.quantity,
        validatedData.type,
        validatedData.reason
      );
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
