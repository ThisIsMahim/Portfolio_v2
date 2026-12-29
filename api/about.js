import { getDb } from "./_lib/mongo.js";
import { readJsonBody, requireAuth, sendJson } from "./_lib/auth.js";

function sanitizeTimeline(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((it) => ({
    period: String(it.period || "").trim(),
    role: String(it.role || "").trim(),
    org: String(it.org || "").trim(),
    detail: String(it.detail || "").trim(),
  }));
}

function sanitizeSkills(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((g, i) => ({
    index: String(g.index || (i + 1 < 10 ? `0${i + 1}` : `${i + 1}`)),
    title: String(g.title || "").trim(),
    items: Array.isArray(g.items)
      ? g.items.map((sk) => ({
          name: String(sk.name || "").trim(),
          level: Math.max(0, Math.min(100, Number(sk.level) || 0)),
        }))
      : [],
  }));
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const col = db.collection("profile");

    if (req.method === "GET") {
      const doc = await col.findOne({ _id: "main" });
      if (!doc) return sendJson(res, 404, { error: "Profile not seeded" });
      return sendJson(
        res,
        200,
        {
          bio_headline: String(doc.bio_headline || ""),
          bio_text: String(doc.bio_text || ""),
          experience: sanitizeTimeline(doc.experience),
          ventures: sanitizeTimeline(doc.ventures),
          education: sanitizeTimeline(doc.education),
          skills: sanitizeSkills(doc.skills),
        },
        "public, s-maxage=30, stale-while-revalidate=120"
      );
    }

    if (req.method === "PUT") {
      if (!requireAuth(req, res)) return;
      const b = await readJsonBody(req);
      const doc = {
        bio_headline: String(b.bio_headline || "").trim(),
        bio_text: String(b.bio_text || "").trim(),
        experience: sanitizeTimeline(b.experience),
        ventures: sanitizeTimeline(b.ventures),
        education: sanitizeTimeline(b.education),
        skills: sanitizeSkills(b.skills),
        updatedAt: new Date(),
      };
      await col.updateOne({ _id: "main" }, { $set: doc }, { upsert: true });
      return sendJson(res, 200, { ok: true });
    }

    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("api/about error:", err);
    return sendJson(res, 500, { error: "Database error" });
  }
}
