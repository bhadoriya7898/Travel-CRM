import { z } from "zod";

export const emailValidator = z.object({
  from: z.string(),
  to: z.string(),
  cc: z.array(z.string()).default([]),
  subject: z.string(),
  body: z.string(),
  //   attachments: z.array(z.any()).optional(),
});
