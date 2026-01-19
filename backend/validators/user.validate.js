import { z } from "zod";

export const userProfileUpdateValidator = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  mobile: z.string().optional(),
  website: z.string().optional(),
});
