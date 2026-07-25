import { z } from "zod";
import { BUDGET_OPTIONS, Lead, LEAD_STATUSES } from "../models/Lead.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { escapeRegex } from "../utils/escapeRegex.js";

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(160, "Email is too long."),
  budget: z.enum(BUDGET_OPTIONS, {
    errorMap: () => ({ message: "Choose a valid budget range." }),
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your project.")
    .max(1000, "Message must be 1,000 characters or fewer."),
});

const statusSchema = z.object({
  status: z.enum(LEAD_STATUSES, {
    errorMap: () => ({ message: "Choose a valid lead status." }),
  }),
});

export const createLead = asyncHandler(async (req, res) => {
  const parsed = leadSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  const lead = await Lead.create(parsed.data);

  res.status(201).json({
    success: true,
    message: "Thanks — your project request has been received.",
    lead: {
      id: lead._id,
      name: lead.name,
      status: lead.status,
      createdAt: lead.createdAt,
    },
  });
});

export const listLeads = asyncHandler(async (req, res) => {
  const search = String(req.query.search || "")
    .trim()
    .slice(0, 100);
  const status = String(req.query.status || "").trim();
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(req.query.limit, 10) || 25),
  );

  const filter = {};

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ name: regex }, { email: regex }, { message: regex }];
  }

  if (LEAD_STATUSES.includes(status)) {
    filter.status = status;
  }

  const [leads, total, statusCounts] = await Promise.all([
    Lead.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Lead.countDocuments(filter),
    Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $project: { _id: 0, status: "$_id", count: 1 } },
    ]),
  ]);

  const counts = Object.fromEntries(LEAD_STATUSES.map((item) => [item, 0]));
  for (const item of statusCounts) counts[item.status] = item.count;

  res.json({
    success: true,
    leads,
    pagination: {
      page,
      limit,
      total,
      pages: Math.max(1, Math.ceil(total / limit)),
    },
    counts,
  });
});

export const updateLeadStatus = asyncHandler(async (req, res) => {
  const parsed = statusSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0].message,
    });
  }

  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status: parsed.data.status },
    { new: true, runValidators: true },
  );

  if (!lead) {
    return res.status(404).json({
      success: false,
      message: "Lead not found.",
    });
  }

  res.json({
    success: true,
    message: `Lead marked as ${lead.status}.`,
    lead,
  });
});
