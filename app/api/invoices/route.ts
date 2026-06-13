import { NextResponse } from "next/server";
import { logActivity } from "@/lib/activity";
import { apiError, parseJsonBody } from "@/lib/api-utils";
import { nextInvoiceId } from "@/lib/ids";
import connectDB from "@/lib/mongodb";
import { InvoiceModel } from "@/lib/models";
import { seedDatabase } from "@/lib/seed-db";
import type { Invoice } from "@/lib/types";

interface CreateInvoiceBody {
  data: Omit<Invoice, "id">;
  username: string;
}

interface UpdateInvoiceBody {
  data: Omit<Invoice, "id">;
  username: string;
}

export async function GET() {
  try {
    await connectDB();
    await seedDatabase();
    const invoices = await InvoiceModel.find().sort({ id: 1 }).lean();
    return NextResponse.json({ invoices });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load invoices";
    return apiError(message);
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<CreateInvoiceBody>(request);
    if (!body?.data || !body?.username) {
      return apiError("Invoice data and username are required", 400);
    }

    const id = await nextInvoiceId();
    const invoice = await InvoiceModel.create({ id, ...body.data });

    const activity = await logActivity(
      "invoice",
      `Invoice ${id} created ($${body.data.amount}) by ${body.username}`,
    );

    return NextResponse.json({ invoice: invoice.toObject(), activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create invoice";
    return apiError(message);
  }
}

export async function PUT(request: Request) {
  try {
    await connectDB();

    const body = await parseJsonBody<UpdateInvoiceBody & { id: string }>(request);
    if (!body?.id || !body?.data || !body?.username) {
      return apiError("Invoice id, data, and username are required", 400);
    }

    const invoice = await InvoiceModel.findOneAndUpdate(
      { id: body.id },
      { $set: body.data },
      { new: true },
    ).lean();

    if (!invoice) {
      return apiError("Invoice not found", 404);
    }

    const activity = await logActivity(
      "invoice",
      `Invoice ${body.id} updated by ${body.username}`,
    );

    return NextResponse.json({ invoice, activity });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update invoice";
    return apiError(message);
  }
}
