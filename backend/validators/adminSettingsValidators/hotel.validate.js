import { z } from "zod";

export const hotelPriceValidator = z.object({
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
  roomType: z.string().optional(),
  mealPlan: z.string().optional(),
  single: z.number().optional(),
  double: z.number().optional(),
  triple: z.number().optional(),
  quad: z.number().optional(),
  cwb: z.number().optional(),
  cnb: z.number().optional(),
});
