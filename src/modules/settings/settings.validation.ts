import { z } from 'zod';

export const CompanySettingsSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    address: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().email(),
    taxNumber: z.string().optional(),
    timezone: z.string().min(1),
    currency: z.string().min(1),
  }),
});

export const ReceiptSettingsSchema = z.object({
  body: z.object({
    header: z.string(),
    footer: z.string(),
    width: z.number(),
    printCustomer: z.boolean(),
    printTax: z.boolean(),
  }),
});

export const PrinterConfigSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    type: z.string().min(1),
    interface: z.string().min(1),
    settings: z.any(),
  }),
});
