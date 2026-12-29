import { getDb } from "../_lib/mongo.js";
import { readJsonBody, requireAuth, sendJson } from "../_lib/auth.js";

function serializePhoto(doc, idx) {
  const num = idx + 1;
  return {
    id: String(doc._id),
    index: num < 10 ? `0${num}` : `${num}`,
    title: String(doc.title || ""),
    category: String(doc.category || "Photography"),
    thumb: String(doc.thumb || doc.full || ""),
    full: String(doc.full || doc.thumb || ""),
    aspect: String(doc.aspect || "wide"),
    meta: String(doc.meta || ""),
  };
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const col = db.collection("photos");

    if (req.method === "GET") {
      const docs = await col.find({}).sort({ order: 1, _id: 1 }).toArray();
      return sendJson(res, 200, { items: docs.map(serializePhoto) }, "public, s-maxage=30, stale-while-revalidate=120");
    }

    if (req.method === "POST") {
      if (!requireAuth(req, res)) return;
      const b = await readJsonBody(req);
      if (!b.title || (!b.full && !b.thumb)) return sendJson(res, 400, { error: "title and image are required" });
      const count = await col.countDocuments();
      const doc = {
        order: typeof b.order === "number" ? b.order : count,
        title: String(b.title).trim(),
        category: String(b.category || "Photography").trim(),
        thumb: String(b.thumb || b.full).trim(),
        full: String(b.full || b.thumb).trim(),
        aspect: String(b.aspect || "wide").trim(),
        meta: String(b.meta || "").trim(),
        updatedAt: new Date(),
      };
      const result = await col.insertOne(doc);
      return sendJson(res, 201, { item: serializePhoto({ ...doc, _id: result.insertedId }, count) });
    }

    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("api/gallery error:", err);
    return sendJson(res, 500, { error: "Database error" });
  }
}
