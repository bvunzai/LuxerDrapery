import connectDB from "@/lib/mongodb";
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

async function seed() {
  await connectDB();

  const existingUsers = await UserModel.countDocuments();
  if (existingUsers > 0) {
    console.log("Database already seeded. Skipping.");
    return;
  }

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

  console.log("Database seeded successfully.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
