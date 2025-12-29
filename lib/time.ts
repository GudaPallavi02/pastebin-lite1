import type { NextApiRequest } from "next";

export function getNow(req: NextApiRequest): Date {
  if (process.env.TEST_MODE === "1") {
    const h = req.headers["x-test-now-ms"];
    if (h) return new Date(Number(h));
  }
  return new Date();
}