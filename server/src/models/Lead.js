import mongoose from "mongoose";

export const LEAD_STATUSES = ["New", "Contacted", "Closed"];
export const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000 - $3,000",
  "$3,000 - $7,500",
  "$7,500+",
];

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 160,
      index: true,
    },
    budget: {
      type: String,
      required: true,
      enum: BUDGET_OPTIONS,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: LEAD_STATUSES,
      default: "New",
      index: true,
    },
    source: {
      type: String,
      default: "Public landing page",
      maxlength: 80,
    },
  },
  { timestamps: true },
);

leadSchema.index({ createdAt: -1 });
leadSchema.index({ name: "text", email: "text", message: "text" });

export const Lead = mongoose.model("Lead", leadSchema);
