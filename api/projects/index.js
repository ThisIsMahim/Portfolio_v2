import { getDb } from "../_lib/mongo.js";
import { readJsonBody, requireAuth, sendJson } from "../_lib/auth.js";

function serializeProject(doc, idx) {
  const num = idx + 1;
  return {
    id: String(doc._id),
    index: num < 10 ? `0${num}` : `${num}`,
    slug: String(doc.slug || ""),
    title: String(doc.title || ""),
    subtitle: String(doc.subtitle || ""),
    category: String(doc.category || "Commercial"),
    category_slug: String(doc.category_slug || "commercial"),
    tags: String(doc.tags || ""),
    description: String(doc.description || ""),
    image: String(doc.image || ""),
    live_url: String(doc.live_url || ""),
    github_url: String(doc.github_url || ""),
    is_private: Boolean(doc.is_private),
    featured: Boolean(doc.featured),
  };
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const col = db.collection("projects");

    if (req.method === "GET") {
      const docs = await col.find({}).sort({ order: 1, _id: 1 }).toArray();
      return sendJson(res, 200, { items: docs.map(serializeProject) }, "public, s-maxage=30, stale-while-revalidate=120");
    }

    if (req.method === "POST") {
      if (!requireAuth(req, res)) return;
      const b = await readJsonBody(req);
      if (!b.title) return sendJson(res, 400, { error: "title is required" });
      const count = await col.countDocuments();
      const title = String(b.title).trim();
      const slug = String(b.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
      const doc = {
        order: typeof b.order === "number" ? b.order : count,
        slug,
        title,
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
      const result = await col.insertOne(doc);
      return sendJson(res, 201, { item: serializeProject({ ...doc, _id: result.insertedId }, count) });
    }

    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("api/projects error:", err);
    return sendJson(res, 500, { error: "Database error" });
  }
}
