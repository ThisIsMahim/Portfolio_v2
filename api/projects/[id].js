import { ObjectId } from "mongodb";
import { getDb } from "../_lib/mongo.js";
import { readJsonBody, requireAuth, sendJson } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (!requireAuth(req, res)) return;
  const id = req.query?.id || req.params?.id;
  if (!id || !ObjectId.isValid(id)) return sendJson(res, 400, { error: "Invalid project id" });

  try {
    const db = await getDb();
    const col = db.collection("projects");
    const _id = new ObjectId(id);

    if (req.method === "PUT") {
      const b = await readJsonBody(req);
      const update = {
        title: String(b.title || "").trim(),
        subtitle: String(b.subtitle || "").trim(),
        category: String(b.category || "Commercial").trim(),
        category_slug: String(b.category_slug || "commercial").trim(),
        tags: String(b.tags || "").trim(),
        description: String(b.description || "").trim(),
        image: String(b.image || "").trim(),
        live_url: String(b.live_url || "").trim(),
        github_url: String(b.github_url || "").trim(),
        is_private: Boolean(b.is_private),
        featured: Boolean(b.featured),
        updatedAt: new Date(),
      };
      await col.updateOne({ _id }, { $set: update });
      return sendJson(res, 200, { ok: true, id });
    }

    if (req.method === "DELETE") {
      await col.deleteOne({ _id });
      return sendJson(res, 200, { ok: true, id });
    }

    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("api/projects/[id] error:", err);
    return sendJson(res, 500, { error: "Database error" });
  }
}
