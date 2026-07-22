import { z } from 'zod';

export const SupplierSchema = z.object({
  name: z.string().min(1),
});
