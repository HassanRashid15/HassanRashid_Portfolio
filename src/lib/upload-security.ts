export const UPLOAD_MAX_BYTES = 5 * 1024 * 1024; // 5MB

const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const ALLOWED_EXT = new Set([".pdf", ".jpg", ".jpeg", ".png", ".webp", ".gif"]);

export function getFileExtension(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
}

export function assertSafeUpload(file: File): void {
  if (!file || !(file instanceof File)) {
    throw new Error("No file provided.");
  }

  if (file.size <= 0) {
    throw new Error("File is empty.");
  }

  if (file.size > UPLOAD_MAX_BYTES) {
    throw new Error("File is too large. Max size is 5MB.");
  }

  const ext = getFileExtension(file.name);
  const mimeOk = ALLOWED_MIME.has(file.type);
  const extOk = ALLOWED_EXT.has(ext);

  if (!mimeOk && !extOk) {
    throw new Error("Unsupported file type. Please upload a PDF or image (JPG, PNG, WEBP, GIF).");
  }

  // Prefer matching mime when browser provides one
  if (file.type && !mimeOk) {
    throw new Error("Unsupported file type. Please upload a PDF or image.");
  }
}

/** Cap extracted text so huge PDFs cannot flood chat / memory. */
export function clampExtractedText(text: string, maxChars = 8000): string {
  const cleaned = text.replace(/\0/g, "").trim();
  if (cleaned.length <= maxChars) return cleaned;
  return `${cleaned.slice(0, maxChars)}\n\n…[truncated for safety]`;
}
