// Cloudinary upload helper returning auto-optimized WebP CDN URLs (thumb + full).
import { v2 as cloudinary } from "cloudinary";

let configured = false;

function ensureConfig() {
  if (configured) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  configured = true;
}

export async function uploadImage(dataOrUrl, folder = "portfolio/uploads") {
  ensureConfig();
  const res = await cloudinary.uploader.upload(dataOrUrl, {
    folder,
    resource_type: "image",
    overwrite: false,
  });
  const thumb = cloudinary.url(res.public_id, {
    fetch_format: "auto",
    quality: "auto",
    width: 900,
    crop: "limit",
    secure: true,
  });
  const full = cloudinary.url(res.public_id, {
    fetch_format: "auto",
    quality: "auto",
    width: 1920,
    crop: "limit",
    secure: true,
  });
  const card = cloudinary.url(res.public_id, {
    fetch_format: "auto",
    quality: "auto",
    width: 1400,
    crop: "limit",
    secure: true,
  });
  return {
    public_id: res.public_id,
    url: card,
    thumb,
    full,
  };
}
