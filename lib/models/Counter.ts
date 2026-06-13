import mongoose, { Schema, type Model } from "mongoose";

export interface CounterDocument {
  name: "customer" | "invoice" | "quotation";
  seq: number;
}

const counterSchema = new Schema<CounterDocument>(
  {
    name: { type: String, required: true, unique: true },
    seq: { type: Number, required: true, min: 1 },
  },
  { versionKey: false },
);

export const CounterModel: Model<CounterDocument> =
  mongoose.models.Counter ?? mongoose.model<CounterDocument>("Counter", counterSchema);

export async function getNextSequence(name: CounterDocument["name"]): Promise<number> {
  const counter = await CounterModel.findOneAndUpdate(
    { name },
    { $inc: { seq: 1 } },
    { new: false, upsert: true, setDefaultsOnInsert: true },
  ).lean();

  return counter?.seq ?? 1;
}
