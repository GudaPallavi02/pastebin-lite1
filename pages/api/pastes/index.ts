import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../lib/db";
import { nanoid } from "nanoid";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { content, ttl_seconds, max_views } = req.body || {};

  if (!content || typeof content !== "string" || content.trim().length === 0) {
    return res.status(400).json({ error: "Invalid content" });
  }
  if (ttl_seconds !== undefined && (!Number.isInteger(ttl_seconds) || ttl_seconds < 1)) {
    return res.status(400).json({ error: "Invalid ttl_seconds" });
  }
  if (max_views !== undefined && (!Number.isInteger(max_views) || max_views < 1)) {
    return res.status(400).json({ error: "Invalid max_views" });
  }

  const id = nanoid(10);
  const expiresAt = ttl_seconds ? new Date(Date.now() + ttl_seconds * 1000) : null;

  await prisma.paste.create({
    data: {
      id,
      content,
      expiresAt,
      maxViews: max_views ?? null
    }
  });

  const base = process.env.NEXT_PUBLIC_BASE_URL || "";
  res.status(201).json({
    id,
    url: `${base}/p/${id}`
  });
}