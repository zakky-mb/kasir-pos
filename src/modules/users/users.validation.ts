import { z } from 'zod';

export const UserDTO = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6).optional(),
    roleId: z.string().uuid(),
    outletId: z.string().uuid().optional(),
    isActive: z.boolean().optional(),
  }),
});
