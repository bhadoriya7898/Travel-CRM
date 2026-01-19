import { z } from "zod";

export const addQueryValidate = z.object({
  type: z.enum(["client", "agent", "corporate"]),
  firstName: z.string(),
  email: z.string(),
  mobile: z.string(),
  city: z.string(),
  branch: z.string(),
  destination: z.string(),
  fromDate: z.string(),
  toDate: z.string(),
  adult: z.coerce.number(),
  leadSource: z.string(),
  priority: z.enum(["general", "hot"]).default("general"),
  lastName: z.string().optional(),
  child: z.coerce.number().optional(),
  infant: z.coerce.number().optional(),
  companyName: z.string().optional(),
  gst: z.string().optional(),
  address: z.string().optional(),
  secondMobile: z.string().optional(),
  secondEmail: z.string().optional(),
  // assignTo: z.string().optional(),
  service: z.string().optional(),
  remark: z.string().optional(),
});

export const editQueryValidate = z.object({
  firstName: z.string().optional(),
  email: z.string().optional(),
  mobile: z.string().optional(),
  city: z.string().optional(),
  lastName: z.string().optional(),
  gst: z.string().optional(),
  adult: z.coerce.number(),
  child: z.coerce.number().optional(),
  infant: z.coerce.number().optional(),
  companyName: z.string().optional(),
  destination: z.string().optional(),
  address: z.string().optional(),
  dateOfBirth: z.string().optional(),
  marriageAnniversary: z.string().optional(),
  secondMobile: z.string().optional(),
  secondEmail: z.string().optional(),
    service: z.string().optional(),
   remark: z.string().optional(),
});

export const voucherValidate = z.object({
  title: z.string().min(1, "Title is required"),
  confirmationNo: z.number({
    required_error: "Confirmation number is required",
    invalid_type_error: "Confirmation number must be a number",
  }),
  supplier: z.object({}).passthrough({
    required_error: "Supplier details are required",
  }),
  hotel: z.object({}).passthrough({
    required_error: "Hotel details are required",
  }),
  destination: z.string().min(1, "Destination is required"),
  leadPaxName: z.string().min(1, "Lead pax name is required"),
  checkInDate: z.string().min(1, "Check-in date is required"),
  checkOutDate: z.string().min(1, "Check-out date is required"),
  nights: z.number({
    required_error: "Nights count is required",
    invalid_type_error: "Nights must be a number",
  }),
  totalRooms: z.coerce.number().optional(),
  roomType: z.string().optional(),
  noOfPax: z.coerce.number().optional(),
  transferMode: z.string().optional(),
  mealPlan: z.string().optional(),
  remarks: z.string().optional(),
  inclusions: z.string().optional(),
  terms: z.string().optional(),
  transports: z.array(z.object().passthrough()).optional(),
});

export const billingValidate = z.object({
  paymentId: z.string().optional(),
  transactionId: z.string().optional(),
  type: z.string().optional(),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  paymentDate: z.string().min(1, "Payment date is required"),
  status: z.enum(["pending", "paid", "failed", "scheduled"], {
    errorMap: () => ({ message: "Invalid payment status" }),
  }),
  convenienceFees: z.coerce.number().optional(),
  receipt: z.string().optional(),
  remark: z.string().optional(),
  paymentLink: z
    .string()
    .regex(/^[a-f\d]{24}$/i, "Invalid MongoDB ObjectId")
    .optional(),
});
