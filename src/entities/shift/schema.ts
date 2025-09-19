import { z } from 'zod';

export const ShiftSchema = z.object({
  id: z.union([z.string(), z.number()]).transform(String).catch(''),
  logo: z.string().url().optional().catch(undefined),
  address: z.string().catch(''),
  companyName: z.string().catch(''),
  dateStartByCity: z.string().catch(''),
  timeStartByCity: z.string().catch(''),
  timeEndByCity: z.string().catch(''),
  currentWorkers: z.coerce.number().catch(0),
  planWorkers: z.coerce.number().catch(0),
  workTypes: z.string().catch(''),
  priceWorker: z.coerce.number().catch(0),
  customerFeedbacksCount: z.coerce.number().catch(0),
  customerRating: z.coerce.number().min(0).max(5).catch(0),
});

export const ShiftListResponseSchema = z.object({
  data: z.array(ShiftSchema),
});

export type Shift = z.infer<typeof ShiftSchema>;
