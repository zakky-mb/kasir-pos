import { z } from 'zod';

export const RoleDTO = z.object({
  body: z.object({
    name: z.string().min(1),
    description: z.string().optional(),
    permissionIds: z.array(z.string().uuid()).optional(),
  }),
});
