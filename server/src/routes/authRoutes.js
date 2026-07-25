import { Router } from "express";
import {
  getCurrentAdmin,
  login,
  logout,
} from "../controllers/authController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", requireAdmin, getCurrentAdmin);

export default router;
