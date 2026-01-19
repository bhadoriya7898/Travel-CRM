import { z } from "zod";

// Accommodation Schema
export const accommodation = z.object({
  destination: z.string().min(1),
  supplier: z.any(),
  // type: z.string().min(1),
  name: z.string().min(1),
  category: z.coerce.number(),
  roomName: z.string().min(1),
  mealName: z.string().min(1),
  // hotelOption: z.string().min(1),
  single: z.coerce.number().default(0),
  double: z.coerce.number().default(0),
  triple: z.coerce.number().default(0),
  quad: z.coerce.number().default(0),
  cnb: z.coerce.number().default(0),
  cwb: z.coerce.number().default(0),
  price: z.array(z.object().passthrough()).optional(),

  checkInDate: z.string().min(1),
  checkInTime: z.string().min(1),
  checkOutDate: z.string().min(1),
  checkOutTime: z.string().min(1),
  description: z.string().optional(),
  image: z.any().optional(),
  net: z.coerce.number().optional(),
  markup: z.coerce.number().optional(),
  gross: z.coerce.number().optional(),
  cost: z.coerce.number().optional(),
  unit: z.coerce.number().optional(),
});

// Activity Schema
export const activity = z.object({
  destination: z.string().min(1),
  supplier: z.any(),
  // type: z.string().min(1),
  name: z.string().min(1),
  date: z.string().min(1),
  start: z.string().min(1),
  end: z.string().min(1),
  description: z.string().optional(),
  image: z.any().optional(),
  net: z.coerce.number().optional(),
  markup: z.coerce.number().optional(),
  gross: z.coerce.number().optional(),
  cost: z.coerce.number().optional(),
  unit: z.coerce.number().optional(),

  adult: z.coerce.number().default(0),
  child: z.coerce.number().default(0),
  price: z.array(z.object().passthrough()).optional(),
});

// Transport Schema
export const transport = z.object({
  destination: z.string().min(1),
  supplier: z.any(),
  type: z.string(),
  name: z.string().min(1),
  start: z.string().min(1),
  end: z.string().min(1),
  date: z.string().min(1),
  description: z.string().optional(),
  image: z.any().optional(),
  net: z.coerce.number().optional(),
  markup: z.coerce.number().optional(),
  gross: z.coerce.number().optional(),
  cost: z.coerce.number().optional(),
  unit: z.coerce.number().optional(),

  adult: z.coerce.number().default(0),
  child: z.coerce.number().default(0),
  price: z.array(z.object().passthrough()).optional(),
});

// Flight Schema
export const flight = z.object({
  flightNumber: z.string().min(1),
  supplier: z.any().optional(),
  type: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  name: z.string().min(1),
  start: z.string().min(1),
  end: z.string().min(1),
  date: z.string().min(1),
  description: z.string().optional(),
  image: z.any().optional(),
  net: z.coerce.number().optional(),
  markup: z.coerce.number().optional(),
  gross: z.coerce.number().optional(),
  cost: z.coerce.number().optional(),
  unit: z.coerce.number().optional(),

  adult: z.coerce.number().default(0),
  child: z.coerce.number().default(0),
  price: z.array(z.object().passthrough()).optional(),
});

// Insurance Schema
export const insurance = z.object({
  name: z.string().min(1),
  supplier: z.any(),
  destination: z.string().min(1),
  date: z.string().min(1),
  description: z.string().optional(),
  image: z.any().optional(),
  net: z.coerce.number().optional(),
  markup: z.coerce.number().optional(),
  gross: z.coerce.number().optional(),
  cost: z.coerce.number().optional(),
  unit: z.coerce.number().optional(),

  adult: z.coerce.number().default(0),
  child: z.coerce.number().default(0),
  price: z.array(z.object().passthrough()).optional(),
});

// Build Day Schema (Complete)
export const buildSchema = z.object({
  accommodation: z.array(accommodation),
  activity: z.array(activity),
  transport: z.array(transport),
  flight: z.array(flight),
  insurance: z.array(insurance),
  day: z.string().min(1),
});
