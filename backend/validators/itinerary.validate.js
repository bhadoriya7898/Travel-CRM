import { z } from "zod";

export const itineraryInitialValidator = z.object({
  itineraryName: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  adult: z.number(),
  branch: z.string(),
  notes: z.string().optional(),
  child: z.number().optional(),
  destination: z.string().optional(),
  destinations: z.array(z.string()).optional(),
});

export const itineraryBuildValidator = z.object({
  build: z.any(),
  packageTerms: z.array(z.any()).optional(),
});

export const itineraryPricingValidator = z.object({
  pricing: z.any(),
  extraMarkup: z.number().default(0),
});

export const itineraryValidator = z.object({
  itineraryName: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  adult: z.number(),
  branch: z.string(),
  notes: z.string().optional(),
  child: z.number().optional(),
  destination: z.string(),
  build: z.any(),
  packageTerms: z.array(z.any()).optional(),
  pricing: z.any(),
  extraMarkup: z.number().default(0),
  priceDetails: z.any().optional(),
  comments: z.any().optional(),
  coverImage: z.any().optional(),
  token: z.any().optional(),
  linkSharing: z.any().optional(),
});
