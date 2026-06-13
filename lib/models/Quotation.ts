import mongoose, { Schema, type Model } from "mongoose";
import type { Quotation } from "@/lib/types";

export type QuotationDocument = Quotation;

const quotationSchema = new Schema<QuotationDocument>(
  {
    id: { type: String, required: true, unique: true },
    custId: { type: String, required: true, index: true },
    desc: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["draft", "sent", "accepted", "declined"],
      required: true,
    },
    validUntil: { type: String, required: true },
  },
  { versionKey: false },
);

export const QuotationModel: Model<QuotationDocument> =
  mongoose.models.Quotation ?? mongoose.model<QuotationDocument>("Quotation", quotationSchema);
