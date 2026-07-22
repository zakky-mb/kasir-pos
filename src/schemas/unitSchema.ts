import { z } from 'zod';

export const UnitSchema = z.object({
  name: z.string().min(1),
  symbol: z.string().min(1),
});
