import { NextResponse } from "next/server";
import { logActivity } from "@/lib/activity";
import { apiError, parseJsonBody } from "@/lib/api-utils";
import { nextQuotationId } from "@/lib/ids";
import connectDB from "@/lib/mongodb";
import { QuotationModel } from "@/lib/models";
import { seedDatabase } from "@/lib/seed-db";
import type { Quotation } from "@/lib/types";

interface CreateQuotationBody {
  data: Omit<Quotation, "id">;
  username: string;
}

interface UpdateQuotationBody {
  data: Omit<Quotation, "id">;
  username: string;
}

export async function GET() {
  try {
    await connectDB();
    await seedDatabase();
    const quotations = await QuotationModel.find().sort({ id: 1 }).lean();
    return NextResponse.json({ quotations });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load quotations";
    return apiError(message);
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<CreateQuotationBody>(request);
    if (!body?.data || !body?.username) {
      return apiError("Quotation data and username are required", 400);
    }

    const id = await nextQuotationId();
    const quotation = await QuotationModel.create({ id, ...body.data });

    const activity = await logActivity(
      "quote",
      `Quotation ${id} created ($${body.data.amount}) by ${body.username}`,
    );

    return NextResponse.json({ quotation: quotation.toObject(), activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create quotation";
    return apiError(message);
  }
}

export async function PUT(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<UpdateQuotationBody & { id: string }>(request);
    if (!body?.id || !body?.data || !body?.username) {
      return apiError("Quotation id, data, and username are required", 400);
    }

    const quotation = await QuotationModel.findOneAndUpdate(
      { id: body.id },
      { $set: body.data },
      { new: true },
    ).lean();

    if (!quotation) {
      return apiError("Quotation not found", 404);
    }

    const activity = await logActivity(
      "quote",
      `Quotation ${body.id} updated by ${body.username}`,
    );

    return NextResponse.json({ quotation, activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update quotation";
    return apiError(message);
  }
}
