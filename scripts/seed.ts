import connectDB from "@/lib/mongodb";
import { seedDatabase } from "@/lib/seed-db";

async function seed() {
  await connectDB();
  await seedDatabase();
  console.log("Database seeded successfully.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
