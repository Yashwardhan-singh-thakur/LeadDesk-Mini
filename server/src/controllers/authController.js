import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { Admin } from "../models/Admin.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

function cookieOptions() {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    maxAge: 8 * 60 * 60 * 1000,
    path: "/",
  };
}

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0].message,
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const email = parsed.data.email.toLowerCase();
  const admin = await Admin.findOne({ email }).select("+passwordHash");
  const passwordMatches = admin
    ? await bcrypt.compare(parsed.data.password, admin.passwordHash)
    : false;

  if (!admin || !passwordMatches) {
    return res.status(401).json({
      success: false,
      message: "Incorrect email or password.",
    });
  }

  const token = jwt.sign(
    { sub: admin._id.toString(), role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "8h", issuer: "leaddesk-mini" },
  );

  res.cookie("admin_token", token, cookieOptions());
  res.json({
    success: true,
    admin: { id: admin._id, name: admin.name, email: admin.email },
  });
});

export function logout(req, res) {
  res.clearCookie("admin_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  res.json({ success: true, message: "Logged out successfully." });
}

export function getCurrentAdmin(req, res) {
  res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
    },
  });
}
