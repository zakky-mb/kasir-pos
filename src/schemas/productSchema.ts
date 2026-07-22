import { z } from 'zod';

export const ProductSchema = z.object({
  name: z.string().min(1),
  sku: z.string().min(1),
  price: z.number().min(0),
  stock: z.number().int().min(0),
  categoryId: z.string().uuid(),
  unitId: z.string().uuid(),
  supplierId: z.string().uuid(),
});
