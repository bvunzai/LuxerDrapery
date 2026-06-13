import mongoose, { Schema, type Model } from "mongoose";
import type { Invoice } from "@/lib/types";

export type InvoiceDocument = Invoice;

const invoiceSchema = new Schema<InvoiceDocument>(
  {
    id: { type: String, required: true, unique: true },
    custId: { type: String, required: true, index: true },
    desc: { type: String, required: true, trim: true },
    amount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "paid", "overdue", "draft"],
      required: true,
    },
    date: { type: String, required: true },
  },
  { versionKey: false },
);

export const InvoiceModel: Model<InvoiceDocument> =
  mongoose.models.Invoice ?? mongoose.model<InvoiceDocument>("Invoice", invoiceSchema);
