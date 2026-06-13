import { NextResponse } from "next/server";
import { getRecentActivity, logActivity } from "@/lib/activity";
import { apiError, parseJsonBody } from "@/lib/api-utils";
import connectDB from "@/lib/mongodb";
import { CustomerModel, InvoiceModel, QuotationModel, UserModel } from "@/lib/models";
import { seedDatabase } from "@/lib/seed-db";
import type { SafeUser } from "@/lib/types";

interface LoginBody {
  username: string;
  password: string;
}

export async function POST(request: Request) {
  try {
    await connectDB();
    await seedDatabase();

    const body = await parseJsonBody<LoginBody>(request);
    if (!body?.username || !body?.password) {
      return apiError("Username and password are required", 400);
    }

    const user = await UserModel.findOne({
      username: body.username.trim(),
      password: body.password,
    }).lean();

    if (!user) {
      return apiError("Invalid username or password", 401);
    }

    const [customers, invoices, quotations, activity] = await Promise.all([
      CustomerModel.find().sort({ id: 1 }).lean(),
      InvoiceModel.find().sort({ id: 1 }).lean(),
      QuotationModel.find().sort({ id: 1 }).lean(),
      getRecentActivity(),
    ]);

    const loginActivity = await logActivity("login", `User "${user.username}" logged in`);

    const safeUser: SafeUser = {
      id: user.id,
      username: user.username,
      role: user.role,
    };

    return NextResponse.json({
      user: safeUser,
      customers,
      invoices,
      quotations,
      activity: [loginActivity, ...activity],
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return apiError(message);
  }
}
