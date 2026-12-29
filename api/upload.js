import { readJsonBody, requireAuth, sendJson } from "./_lib/auth.js";
import { uploadImage } from "./_lib/cloudinary.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
  if (!requireAuth(req, res)) return;

  try {
    const b = await readJsonBody(req);
    const data = String(b.data || "").trim();
    const kind = b.kind === "gallery" ? "portfolio/gallery" : "portfolio/projects";
    if (!data) return sendJson(res, 400, { error: "Missing image data or URL" });
    const uploaded = await uploadImage(data, kind);
    return sendJson(res, 200, uploaded);
  } catch (err) {
    console.error("api/upload error:", err);
    return sendJson(res, 500, { error: "Cloudinary upload failed" });
  }
}
