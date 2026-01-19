import { z } from "zod";

export const addCorporateValidator = z.object({
  firstName: z.string(),
  email: z.string(),
  mobile: z.string(),
  city: z.string(),
  // user: z.string(),
  branch: z.string(),
  company: z.string().optional(),
  gst: z.string().optional(),
  lastName: z.string().optional(),
  address: z.string().optional(),
  secondMobile: z.string().optional(),
  secondEmail: z.string().optional(),
});

export const editCorporateValidator = z.object({
  firstName: z.string(),
  email: z.string(),
  mobile: z.string(),
  city: z.string(),
  lastName: z.string().optional(),
  address: z.string().optional(),
  dateOfBirth: z.string().optional(),
  marriageAnniversary: z.string().optional(),
  secondMobile: z.string().optional(),
  secondEmail: z.string().optional(),
});
