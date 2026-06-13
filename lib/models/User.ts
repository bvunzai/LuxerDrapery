import mongoose, { Schema, type Model } from "mongoose";
import type { User } from "@/lib/types";

export interface UserDocument extends Omit<User, "id"> {
  id: number;
}

const userSchema = new Schema<UserDocument>(
  {
    id: { type: Number, required: true, unique: true },
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["Administrator", "Staff"], required: true },
  },
  { versionKey: false },
);

export const UserModel: Model<UserDocument> =
  mongoose.models.User ?? mongoose.model<UserDocument>("User", userSchema);
