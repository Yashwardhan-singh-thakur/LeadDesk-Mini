import { Router } from "express";
import {
  createLead,
  listLeads,
  updateLeadStatus,
} from "../controllers/leadController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

router.post("/", createLead);
router.get("/", requireAdmin, listLeads);
router.patch("/:id/status", requireAdmin, updateLeadStatus);

export default router;
