import { ObjectId } from "mongodb";
import { getDb } from "../_lib/mongo.js";
import { readJsonBody, requireAuth, sendJson } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (!requireAuth(req, res)) return;
  const id = req.query?.id || req.params?.id;
  if (!id || !ObjectId.isValid(id)) return sendJson(res, 400, { error: "Invalid photo id" });

  try {
    const db = await getDb();
    const col = db.collection("photos");
    const _id = new ObjectId(id);

    if (req.method === "PUT") {
      const b = await readJsonBody(req);
      const update = {
        title: String(b.title || "").trim(),
        category: String(b.category || "Photography").trim(),
        thumb: String(b.thumb || b.full || "").trim(),
        full: String(b.full || b.thumb || "").trim(),
        aspect: String(b.aspect || "wide").trim(),
        meta: String(b.meta || "").trim(),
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
    console.error("api/gallery/[id] error:", err);
    return sendJson(res, 500, { error: "Database error" });
  }
}
