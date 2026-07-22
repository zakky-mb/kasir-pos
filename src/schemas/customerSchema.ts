import { z } from 'zod';

export const CustomerSchema = z.object({
  name: z.string().min(1),
});
