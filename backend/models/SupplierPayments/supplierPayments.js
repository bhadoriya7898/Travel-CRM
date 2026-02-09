import mongoose, { Schema } from "mongoose";

export const supplierPaymentsSchema = new Schema(
  {
    serviceId: {
      type: String,
      required: true,
    },
    confirmationNo: {
      type: Number,
      required: true,
    },
    paymentProof: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    cancellation: {
      type: Boolean,
      default: false,
    },
    paymentDate: {
      type: String,
      required: true,
    },
    pending: {
      type: Number,
    },
    query: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Query",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const SupplierPayment = mongoose.model(
  "SupplierPayment",
  supplierPaymentsSchema
);

