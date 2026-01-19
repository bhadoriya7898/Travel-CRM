import { z } from "zod";

export const activityPriceValidator = z.object({
  fromDate: z.string(),
  toDate: z.string(),
  adultRate: z.number(),
  childRate: z.number(),
});
