import { NextResponse } from "next/server";
import { logActivity } from "@/lib/activity";
import { apiError, parseJsonBody } from "@/lib/api-utils";
import connectDB from "@/lib/mongodb";
import { CustomerModel } from "@/lib/models";

interface DeleteCustomerBody {
  username: string;
  label: string;
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    await connectDB();
    const { id } = await params;

    const body = await parseJsonBody<DeleteCustomerBody>(request);
    if (!body?.username) {
      return apiError("Username is required", 400);
    }

    const result = await CustomerModel.deleteOne({ id });
    if (result.deletedCount === 0) {
      return apiError("Customer not found", 404);
    }

    const activity = await logActivity(
      "customer",
      `Customer ${id} deleted by ${body.username}`,
    );

    return NextResponse.json({ id, activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete customer";
    return apiError(message);
  }
}
