// Generate scrypt ADMIN_PASSWORD_HASH and random SESSION_SECRET for .env / Vercel.
// Usage: node scripts/hash-password.mjs "your-strong-password"
import crypto from "node:crypto";
import { hashPassword } from "../api/_lib/auth.js";

const pw = process.argv[2];
if (!pw || pw.length < 6) {
  console.error('Usage: node scripts/hash-password.mjs "<password (min 6 chars)>"');
  process.exit(1);
}

const hash = hashPassword(pw);
const secret = crypto.randomBytes(32).toString("hex");
console.log(`ADMIN_USERNAME=mahim`);
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log(`SESSION_SECRET=${secret}`);
