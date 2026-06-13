import {
  INITIAL_CUSTOMERS,
  INITIAL_INVOICES,
  INITIAL_QUOTATIONS,
  NEXT_IDS,
  USERS,
} from "@/lib/data";
import {
  ActivityModel,
  CounterModel,
  CustomerModel,
  InvoiceModel,
  QuotationModel,
  UserModel,
} from "@/lib/models";

export async function seedDatabase(): Promise<void> {
  const existingUsers = await UserModel.countDocuments();
  if (existingUsers > 0) return;

  await Promise.all([
    UserModel.insertMany(USERS),
    CustomerModel.insertMany(INITIAL_CUSTOMERS),
    InvoiceModel.insertMany(INITIAL_INVOICES),
    QuotationModel.insertMany(INITIAL_QUOTATIONS),
    CounterModel.insertMany([
      { name: "customer", seq: NEXT_IDS.customer },
      { name: "invoice", seq: NEXT_IDS.invoice },
      { name: "quotation", seq: NEXT_IDS.quotation },
    ]),
    ActivityModel.deleteMany({}),
  ]);
}
