import { Router } from "express";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { logger } from "../lib/logger";

const router = Router();

const DATA_DIR = join(process.cwd(), "data");
const VISITORS_FILE = join(DATA_DIR, "visitors.json");

interface VisitorRecord {
  ip: string;
  userAgent: string;
  referrer: string;
  firstSeen: string;
  lastSeen: string;
  visits: number;
}

function loadVisitors(): Record<string, VisitorRecord> {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  if (!existsSync(VISITORS_FILE)) return {};
  try {
    return JSON.parse(readFileSync(VISITORS_FILE, "utf-8"));
  } catch {
    return {};
  }
}

function saveVisitors(data: Record<string, VisitorRecord>) {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(VISITORS_FILE, JSON.stringify(data, null, 2));
}

function getClientIp(req: import("express").Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string") return forwarded.split(",")[0].trim();
  return (
    (req.headers["x-real-ip"] as string) ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

// POST /api/track-visitor
router.post("/track-visitor", (req, res) => {
  try {
    const ip = getClientIp(req);
    const userAgent = req.headers["user-agent"] || "";
    const referrer = req.body?.referrer || req.headers["referer"] || "";
    const now = new Date().toISOString();

    const visitors = loadVisitors();
    const existing = visitors[ip];

    if (existing) {
      existing.lastSeen = now;
      existing.visits += 1;
      existing.userAgent = userAgent;
      visitors[ip] = existing;
      saveVisitors(visitors);
      logger.info({ ip, visits: existing.visits }, "returning visitor");
      return res.json({ returning: true, visits: existing.visits });
    }

    visitors[ip] = { ip, userAgent, referrer, firstSeen: now, lastSeen: now, visits: 1 };
    saveVisitors(visitors);
    logger.info({ ip }, "new visitor");
    return res.json({ returning: false, visits: 1 });
  } catch (err) {
    logger.error(err, "track-visitor error");
    return res.status(500).json({ error: "Tracking failed" });
  }
});

// GET /api/visitors — summary dashboard
router.get("/visitors", (_req, res) => {
  try {
    const visitors = loadVisitors();
    const list = Object.values(visitors).sort(
      (a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime()
    );
    return res.json({
      total: list.length,
      returning: list.filter((v) => v.visits > 1).length,
      visitors: list,
    });
  } catch (err) {
    logger.error(err, "visitors list error");
    return res.status(500).json({ error: "Failed to load visitors" });
  }
});

export default router;
