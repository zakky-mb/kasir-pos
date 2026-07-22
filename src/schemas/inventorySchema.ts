import { z } from 'zod';

export const inventoryAdjustmentSchema = z.object({
  productId: z.string(),
  quantity: z.number().int(),
  type: z.enum(['IN', 'OUT', 'ADJUSTMENT', 'TRANSFER', 'SALE']),
  reason: z.string().optional(),
});
