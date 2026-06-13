import mongoose, { Schema, type Model } from "mongoose";
import type { Customer } from "@/lib/types";

export type CustomerDocument = Customer;

const customerSchema = new Schema<CustomerDocument>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    cell: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    address: { type: String, required: true, trim: true },
    joined: { type: String, required: true },
  },
  { versionKey: false },
);

export const CustomerModel: Model<CustomerDocument> =
  mongoose.models.Customer ?? mongoose.model<CustomerDocument>("Customer", customerSchema);
