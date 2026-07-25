import jwt from "jsonwebtoken";
import { Admin } from "../models/Admin.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const requireAdmin = asyncHandler(async (req, res, next) => {
  const token = req.cookies.admin_token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      success: false,
      message: "Your session is invalid or has expired.",
    });
  }

  const admin = await Admin.findById(payload.sub).select("name email");
  if (!admin) {
    return res.status(401).json({
      success: false,
      message: "Admin account no longer exists.",
    });
  }

  req.admin = admin;
  next();
});
