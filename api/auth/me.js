import { getSession, sendJson } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed" });
  const sess = getSession(req);
  if (!sess) return sendJson(res, 401, { authenticated: false });
  return sendJson(res, 200, { authenticated: true, username: sess.u });
}
