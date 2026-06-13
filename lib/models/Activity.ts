import mongoose, { Schema, type Model } from "mongoose";
import type { ActivityItem } from "@/lib/types";

export interface ActivityDocument extends ActivityItem {
  createdAt: Date;
}

const activitySchema = new Schema<ActivityDocument>(
  {
    type: {
      type: String,
      enum: ["login", "logout", "invoice", "quote", "customer"],
      required: true,
    },
    text: { type: String, required: true, trim: true },
    time: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  { versionKey: false },
);

export const ActivityModel: Model<ActivityDocument> =
  mongoose.models.Activity ?? mongoose.model<ActivityDocument>("Activity", activitySchema);
