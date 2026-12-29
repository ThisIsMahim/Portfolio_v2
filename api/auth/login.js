import { createSessionToken, readJsonBody, sendJson, setSessionCookie, verifyCredentials } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
  const body = await readJsonBody(req);
  const username = String(body.username || "").trim();
  const password = String(body.password || "");
  if (!verifyCredentials(username, password)) {
    return sendJson(res, 401, { error: "Invalid credentials" });
  }
  const token = createSessionToken(username);
  setSessionCookie(res, token);
  return sendJson(res, 200, { ok: true, username });
}
