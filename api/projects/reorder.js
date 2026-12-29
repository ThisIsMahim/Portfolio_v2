import { ObjectId } from "mongodb";
import { getDb } from "../_lib/mongo.js";
import { readJsonBody, requireAuth, sendJson } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "PATCH" && req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
  if (!requireAuth(req, res)) return;

  try {
    const b = await readJsonBody(req);
    const ids = Array.isArray(b.ids) ? b.ids : [];
    const ops = [];
    for (let i = 0; i < ids.length; i++) {
      if (ObjectId.isValid(ids[i])) {
        ops.push({
          updateOne: {
            filter: { _id: new ObjectId(ids[i]) },
            update: { $set: { order: i, updatedAt: new Date() } },
          },
        });
      }
    }
    if (ops.length > 0) {
      const db = await getDb();
      await db.collection("projects").bulkWrite(ops);
    }
    return sendJson(res, 200, { ok: true, count: ops.length });
  } catch (err) {
    console.error("api/projects/reorder error:", err);
    return sendJson(res, 500, { error: "Reorder failed" });
  }
}
