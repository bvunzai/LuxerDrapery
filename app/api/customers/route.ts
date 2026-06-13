import { NextResponse } from "next/server";
import { logActivity } from "@/lib/activity";
import { apiError, parseJsonBody } from "@/lib/api-utils";
import { nextCustomerId } from "@/lib/ids";
import connectDB from "@/lib/mongodb";
import { CustomerModel } from "@/lib/models";
import { seedDatabase } from "@/lib/seed-db";
import type { Customer } from "@/lib/types";
import { todayISO } from "@/lib/utils";

interface CreateCustomerBody {
  data: Omit<Customer, "id" | "joined"> & { joined?: string };
  username: string;
}

interface UpdateCustomerBody {
  data: Omit<Customer, "id" | "joined"> & { joined?: string };
  username: string;
}

export async function GET() {
  try {
    await connectDB();
    await seedDatabase();
    const customers = await CustomerModel.find().sort({ id: 1 }).lean();
    return NextResponse.json({ customers });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load customers";
    return apiError(message);
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<CreateCustomerBody>(request);
    if (!body?.data || !body?.username) {
      return apiError("Customer data and username are required", 400);
    }

    const id = await nextCustomerId();
    const customer = await CustomerModel.create({
      id,
      ...body.data,
      joined: body.data.joined ?? todayISO(),
    });

    const activity = await logActivity(
      "customer",
      `Customer "${body.data.name}" (${id}) added by ${body.username}`,
    );

    return NextResponse.json({ customer: customer.toObject(), activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create customer";
    return apiError(message);
  }
}

export async function PUT(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<UpdateCustomerBody & { id: string }>(request);
    if (!body?.id || !body?.data || !body?.username) {
      return apiError("Customer id, data, and username are required", 400);
    }

    const customer = await CustomerModel.findOneAndUpdate(
      { id: body.id },
      { $set: body.data },
      { new: true },
    ).lean();

    if (!customer) {
      return apiError("Customer not found", 404);
    }

    const activity = await logActivity(
      "customer",
      `Customer ${body.id} updated by ${body.username}`,
    );

    return NextResponse.json({ customer, activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update customer";
    return apiError(message);
  }
}
