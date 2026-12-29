// Local preview & Vercel-compatible /api/* server for Portfolio v2.
// Usage: node scripts/serve.mjs [dir] [port]
import "dotenv/config";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

import authLogin from "../api/auth/login.js";
import authMe from "../api/auth/me.js";
import authLogout from "../api/auth/logout.js";
import projectsIndex from "../api/projects/index.js";
import projectsById from "../api/projects/[id].js";
import projectsReorder from "../api/projects/reorder.js";
import galleryIndex from "../api/gallery/index.js";
import galleryById from "../api/gallery/[id].js";
import galleryReorder from "../api/gallery/reorder.js";
import aboutHandler from "../api/about.js";
import uploadHandler from "../api/upload.js";

const dir = path.resolve(process.argv[2] || "dist");
const port = Number(process.argv[3] || 4179);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".wasm": "application/wasm",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

async function routeApi(req, res, pathname) {
  req.query = {};
  if (pathname === "/api/auth/login") return authLogin(req, res);
  if (pathname === "/api/auth/me") return authMe(req, res);
  if (pathname === "/api/auth/logout") return authLogout(req, res);
  if (pathname === "/api/projects") return projectsIndex(req, res);
  if (pathname === "/api/projects/reorder") return projectsReorder(req, res);
  if (pathname.startsWith("/api/projects/")) {
    req.query.id = pathname.slice("/api/projects/".length);
    return projectsById(req, res);
  }
  if (pathname === "/api/gallery") return galleryIndex(req, res);
  if (pathname === "/api/gallery/reorder") return galleryReorder(req, res);
  if (pathname.startsWith("/api/gallery/")) {
    req.query.id = pathname.slice("/api/gallery/".length);
    return galleryById(req, res);
  }
  if (pathname === "/api/about") return aboutHandler(req, res);
  if (pathname === "/api/upload") return uploadHandler(req, res);

  res.statusCode = 404;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ error: "API route not found" }));
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  if (urlPath.startsWith("/api/")) {
    try {
      await routeApi(req, res, urlPath);
    } catch (err) {
      console.error("Local API error:", err);
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Internal server error" }));
    }
    return;
  }

  let rel = decodeURIComponent(urlPath).replace(/^\/+/, "");
  let target = path.join(dir, rel);

  if (!target.startsWith(dir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    target = path.join(target, "index.html");
  } else if (!fs.existsSync(target) && !path.extname(target)) {
    const asDir = path.join(target, "index.html");
    const asHtml = target + ".html";
    if (fs.existsSync(asDir)) target = asDir;
    else if (fs.existsSync(asHtml)) target = asHtml;
  }

  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    const nf = path.join(dir, "404.html");
    if (fs.existsSync(nf)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      fs.createReadStream(nf).pipe(res);
      return;
    }
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });
  fs.createReadStream(target).pipe(res);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio v2 + API preview listening at http://127.0.0.1:${port} (${dir})`);
});
