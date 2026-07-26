import "dotenv/config";
import app from "./expressApp.js";
import { connectDatabase } from "./config/db.js";
import { bootstrapAdmin } from "./utils/bootstrapAdmin.js";

const port = process.env.PORT || 5000;

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error(
      "JWT_SECRET must be set and contain at least 32 characters.",
    );
  }

  await connectDatabase();
  await bootstrapAdmin();

  app.listen(port, () => {
    console.log(`LeadDesk Mini server running on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error("Server failed to start:", error);
  process.exit(1);
});
