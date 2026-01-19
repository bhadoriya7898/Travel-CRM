import { z } from "zod";

const accommodationPriceValidator = z.object({
  single: z.number().nonnegative(),
  double: z.number().nonnegative(),
  triple: z.number().nonnegative(),
  quad: z.number().nonnegative(),
  cwb: z.number().nonnegative(),
  cnb: z.number().nonnegative(),
});

const activityPriceValidator = z.object({
  adultRate: z.number().nonnegative(),
  childRate: z.number().nonnegative(),
});

const transportPriceValidator = z
  .object({
    vehicleCost: z.number().nonnegative().optional(),
    capacity: z.number().int().positive().optional(),

    adultRate: z.number().nonnegative().optional(),
    childRate: z.number().nonnegative().optional(),

    markup: z.number().nonnegative(),
  })
  .refine(
    (data) => {
      const hasPVT =
        data.vehicleCost !== undefined || data.capacity !== undefined;
      const hasSIC =
        data.adultRate !== undefined || data.childRate !== undefined;

      return hasPVT !== hasSIC;
    },
    {
      message:
        "Must provide either PVT (vehicleCost, capacity) OR SIC (adultRate, childRate) fields, but not both",
      path: [],
    }
  )
  .refine(
    (data) => {
      if (data.vehicleCost !== undefined || data.capacity !== undefined) {
        return data.vehicleCost !== undefined && data.capacity !== undefined;
      }
      return true;
    },
    {
      message: "Both vehicleCost and capacity are required for PVT transport",
      path: ["vehicleCost"],
    }
  )
  .refine(
    (data) => {
      if (data.adultRate !== undefined || data.childRate !== undefined) {
        return data.adultRate !== undefined || data.childRate !== undefined;
      }
      return true;
    },
    {
      message:
        "At least one of adultRate or childRate is required for SIC transport",
      path: ["adultRate"],
    }
  );

const insurancePriceValidator = z.object({
  adultRate: z.number().nonnegative(),
  childRate: z.number().nonnegative(),
});

const flightPriceValidator = z.object({
  adultRate: z.number().nonnegative(),
  childRate: z.number().nonnegative(),
});

export {
  accommodationPriceValidator,
  activityPriceValidator,
  transportPriceValidator,
  insurancePriceValidator,
  flightPriceValidator,
};
