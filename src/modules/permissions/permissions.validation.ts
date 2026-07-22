import { z } from 'zod';

export const PermissionDTO = z.object({
  body: z.object({
    code: z.string().min(1),
    name: z.string().min(1),
  }),
});
