import mongoose, { Schema } from "mongoose";

const inclusionExclusionSchema = new Schema(
  {
    inclusionTitle: {
      type: String,
      default: "",
    },
    exclusionTitle: {
      type: String,
      default: "",
    },
    inclusionDescription: {
      type: String,
      default: "",
    },
    exlusionDescription: {
      type: String,
      default: "",
    },
    importantTipsTitle: {
      type: String,
      default: "",
    },
    importantTipsDescription: {
      type: String,
      default: "",
    },
    travellingDocumentsTitle: {
      type: String,
      default: "",
    },
    travellingDocumentsDescription: {
      type: String,
      default: "",
    },
    branch: {
      type: mongoose.Types.ObjectId,
      ref: "Branch",
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
    toObject: {
      virtuals: true,
    },
  }
);

export const InclusionExclusion = mongoose.model(
  "InclusionExclusion",
  inclusionExclusionSchema
);

export { inclusionExclusionSchema };
