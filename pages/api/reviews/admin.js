// pages/api/reviews/admin.js
// Private: list, approve and delete reviews. Needs the admin key in the x-admin-key header.
import { timingSafeEqual } from "crypto";
import { listPending, listApproved, approve, remove } from "../../../lib/reviews";

function authorized(req) {
  const want = process.env.REVIEWS_ADMIN_KEY || "";
  const got = String(req.headers["x-admin-key"] || "");
  if (want.length < 16 || got.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(got), Buffer.from(want));
}

async function refresh(res, slug) {
  // Rebuild the pages that show reviews so the change appears right away.
  const paths = ["/"];
  if (slug) paths.push(`/shop/${slug}`);
  await Promise.all(paths.map((p) => res.revalidate(p).catch(() => {})));
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!authorized(req)) return res.status(401).json({ error: "Not authorized" });

  try {
    if (req.method === "GET") {
      const [pending, approved] = await Promise.all([listPending(), listApproved()]);
      return res.status(200).json({ pending, approved });
    }
    if (req.method === "POST") {
      const { action, id } = req.body || {};
      if (!/^[0-9a-f-]{36}$/.test(String(id || ""))) return res.status(400).json({ error: "Bad id" });
      if (action === "approve") {
        const r = await approve(id);
        if (!r) return res.status(404).json({ error: "Not found" });
        await refresh(res, r.slug);
        return res.status(200).json({ ok: true });
      }
      if (action === "delete") {
        const r = await remove(id);
        await refresh(res, r && r.slug);
        return res.status(200).json({ ok: true });
      }
      return res.status(400).json({ error: "Unknown action" });
    }
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    console.error("reviews: admin failed", e);
    return res.status(500).json({ error: "Storage error" });
  }
}
