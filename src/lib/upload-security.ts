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

type DetectedKind = "pdf" | "jpeg" | "png" | "gif" | "webp";

const EXT_TO_KIND: Record<string, DetectedKind> = {
  ".pdf": "pdf",
  ".jpg": "jpeg",
  ".jpeg": "jpeg",
  ".png": "png",
  ".gif": "gif",
  ".webp": "webp",
};

const MIME_TO_KIND: Record<string, DetectedKind> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpeg",
  "image/jpg": "jpeg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
};

export function getFileExtension(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
}

function startsWithBytes(bytes: Uint8Array, sig: number[]): boolean {
  if (bytes.length < sig.length) return false;
  return sig.every((b, i) => bytes[i] === b);
}

/** Detect real file type from magic bytes (not browser-reported mime). */
export function detectKindFromMagic(bytes: Uint8Array): DetectedKind | null {
  if (startsWithBytes(bytes, [0x25, 0x50, 0x44, 0x46])) return "pdf"; // %PDF
  if (startsWithBytes(bytes, [0xff, 0xd8, 0xff])) return "jpeg";
  if (startsWithBytes(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return "png";
  }
  if (
    startsWithBytes(bytes, [0x47, 0x49, 0x46, 0x38, 0x37, 0x61]) ||
    startsWithBytes(bytes, [0x47, 0x49, 0x46, 0x38, 0x39, 0x61])
  ) {
    return "gif";
  }
  // RIFF....WEBP
  if (
    bytes.length >= 12 &&
    startsWithBytes(bytes, [0x52, 0x49, 0x46, 0x46]) &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "webp";
  }
  return null;
}

/**
 * Validate size, extension, declared mime, and magic bytes (all must agree).
 */
export async function assertSafeUpload(file: File): Promise<void> {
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
  const extKind = EXT_TO_KIND[ext];
  if (!extKind || !ALLOWED_EXT.has(ext)) {
    throw new Error(
      "Unsupported file type. Please upload a PDF or image (JPG, PNG, WEBP, GIF).",
    );
  }

  if (file.type) {
    if (!ALLOWED_MIME.has(file.type)) {
      throw new Error("Unsupported file type. Please upload a PDF or image.");
    }
    const mimeKind = MIME_TO_KIND[file.type];
    if (mimeKind && mimeKind !== extKind) {
      throw new Error("File type does not match file extension.");
    }
  }

  const header = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const magicKind = detectKindFromMagic(header);
  if (!magicKind) {
    throw new Error("File content is not a recognized PDF or image.");
  }
  if (magicKind !== extKind) {
    throw new Error("File content does not match its extension.");
  }
}

/** Cap extracted text so huge PDFs cannot flood chat / memory. */
export function clampExtractedText(text: string, maxChars = 8000): string {
  const cleaned = text.replace(/\0/g, "").trim();
  if (cleaned.length <= maxChars) return cleaned;
  return `${cleaned.slice(0, maxChars)}\n\n…[truncated for safety]`;
}
