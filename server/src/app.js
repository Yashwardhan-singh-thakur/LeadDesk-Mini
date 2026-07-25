import path from "node:path";
import { fileURLToPath } from "node:url";
import cookieParser from "cookie-parser";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import authRoutes from "./routes/authRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy:
      process.env.NODE_ENV === "production"
        ? undefined
        : false,
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(cookieParser());

const publicLeadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions. Please wait a few minutes and try again.",
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: "Too many login attempts. Please try again in 15 minutes.",
  },
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, service: "LeadDesk Mini API" });
});
app.use("/api/auth/login", loginLimiter);
app.use("/api/auth", authRoutes);
app.use("/api/leads", (req, res, next) => {
  if (req.method === "POST") return publicLeadLimiter(req, res, next);
  return next();
});
app.use("/api/leads", leadRoutes);

if (process.env.NODE_ENV === "production") {
  const clientDist = path.resolve(__dirname, "../../client/dist");
  app.use(express.static(clientDist));

  const routeShells = new Map([
    ["/about", "about/index.html"],
    ["/contact", "contact/index.html"],
    ["/faq", "faq/index.html"],
    ["/privacy", "privacy/index.html"],
    ["/terms", "terms/index.html"],
    ["/admin", "admin/index.html"],
    ["/admin/login", "admin/login/index.html"],
  ]);

  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    const routeShell = routeShells.get(req.path.replace(/\/$/, ""));
    return res.sendFile(path.join(clientDist, routeShell || "index.html"));
  });
} else {
  app.use(notFound);
}

app.use(errorHandler);

export default app;
