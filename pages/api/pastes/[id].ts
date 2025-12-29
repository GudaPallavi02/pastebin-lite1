import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "../../../lib/db";
import { getNow } from "../../../lib/time";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const id = String(req.query.id || "");
  const now = getNow(req);

  const paste = await prisma.paste.findUnique({ where: { id } });
  if (!paste) return res.status(404).json({ error: "Not found" });

  if (paste.expiresAt && paste.expiresAt <= now) {
    return res.status(404).json({ error: "Expired" });
  }
  if (paste.maxViews !== null && paste.views >= paste.maxViews) {
    return res.status(404).json({ error: "View limit exceeded" });
  }

  const updated = await prisma.paste.update({
    where: { id },
    data: { views: { increment: 1 } }
  });

  res.status(200).json({
    content: updated.content,
    remaining_views: updated.maxViews === null ? null : Math.max(0, updated.maxViews - updated.views),
    expires_at: updated.expiresAt ? updated.expiresAt.toISOString() : null
  });
}