import { z } from 'zod';

export const EmployeeSchema = z.object({
  name: z.string().min(1),
  pin: z.string().length(6),
  outletId: z.string().uuid(),
});
