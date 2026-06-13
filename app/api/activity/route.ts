import { NextResponse } from "next/server";
import { getRecentActivity, logActivity } from "@/lib/activity";
import { apiError, parseJsonBody } from "@/lib/api-utils";
import connectDB from "@/lib/mongodb";
import { seedDatabase } from "@/lib/seed-db";
import type { ActivityType } from "@/lib/types";

interface ActivityBody {
  type: ActivityType;
  text: string;
}

export async function GET() {
  try {
    await connectDB();
    await seedDatabase();
    const activity = await getRecentActivity();
    return NextResponse.json({ activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load activity";
    return apiError(message);
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<ActivityBody>(request);
    if (!body?.type || !body?.text) {
      return apiError("Activity type and text are required", 400);
    }

    const activity = await logActivity(body.type, body.text);
    return NextResponse.json({ activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to log activity";
    return apiError(message);
  }
}
