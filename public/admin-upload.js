// Admin-only Cloudinary file-picker helper (loaded ONLY on /admin/, never on public pages).
// Reads a selected local image as a Data URL, uploads to /api/upload, and populates bound Blood inputs.
document.addEventListener("change", async (e) => {
  const input = e.target;
  if (!(input instanceof HTMLInputElement) || !input.dataset.cloudinaryKind) return;
  const file = input.files?.[0];
  if (!file) return;

  const statusEl = document.getElementById(input.dataset.statusId || "");
  if (statusEl) statusEl.textContent = "Uploading to Cloudinary...";

  try {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("File read failed"));
      reader.readAsDataURL(file);
    });

    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: dataUrl, kind: input.dataset.cloudinaryKind }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);

    const setField = (id, val) => {
      if (!id || !val) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        el.value = val;
        el.dispatchEvent(new Event("input", { bubbles: true }));
      }
    };

    setField(input.dataset.targetUrl, json.url || json.full);
    setField(input.dataset.targetThumb, json.thumb);
    setField(input.dataset.targetFull, json.full);

    if (statusEl) statusEl.textContent = "Uploaded to Cloudinary.";
  } catch (err) {
    if (statusEl) statusEl.textContent = `Upload failed: ${err.message}`;
  } finally {
    input.value = "";
  }
});
