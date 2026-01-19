import { z } from "zod";

export const transferPriceValidator = z.object({
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
  type: z.string().optional(),
  adultRate: z.number().optional(),
  childRate: z.number().optional(),
  vehicleCost: z.number().optional(),
  capacity: z.number().optional(),
});
