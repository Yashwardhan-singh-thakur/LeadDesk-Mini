import bcrypt from "bcryptjs";
import { Admin } from "../models/Admin.js";

export async function bootstrapAdmin() {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    console.warn(
      "Admin bootstrap skipped. Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD.",
    );
    return;
  }

  if (password.length < 10) {
    throw new Error("ADMIN_PASSWORD must be at least 10 characters long.");
  }

  const existingAdmin = await Admin.findOne({ email }).select("+passwordHash");
  const passwordHash = await bcrypt.hash(password, 12);

  if (!existingAdmin) {
    await Admin.create({ name, email, passwordHash });
    console.log(`Admin user created: ${email}`);
    return;
  }

  existingAdmin.name = name;
  existingAdmin.passwordHash = passwordHash;
  await existingAdmin.save();
  console.log(`Admin user synchronized: ${email}`);
}
