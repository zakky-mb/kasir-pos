import { z } from 'zod';
export const CompanyDTO = z.object({
  body: z.object({
    name: z.string().min(1),
    email: z.string().email(),
  }),
});
