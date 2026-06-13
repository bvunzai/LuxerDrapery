import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";

export async function GET() {
  try {
    await connectDB();

    return NextResponse.json({
      status: "connected",
      database: mongoose.connection.name,
      host: mongoose.connection.host,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Database connection failed";

    return NextResponse.json({ status: "error", message }, { status: 500 });
  }
}
