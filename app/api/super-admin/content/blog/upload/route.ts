import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/super-admin/content/blog/upload
 *
 * Accepts multipart/form-data with a single "file" field (image).
 * Returns { success, url } where url is the publicly accessible image URL.
 *
 * ── Backend requirements ──────────────────────────────────────────────────────
 * This stub returns a placeholder. In production wire it to one of:
 *   • Vercel Blob   → @vercel/blob  put(filename, stream, { access: "public" })
 *   • AWS S3        → @aws-sdk/client-s3  PutObjectCommand + getSignedUrl
 *   • Cloudinary    → cloudinary.uploader.upload(buffer, { folder: "blog" })
 *
 * Real implementation checklist:
 *   1. Validate file type (accept only image/jpeg, image/png, image/webp)
 *   2. Validate file size (reject > 5 MB)
 *   3. Generate a unique filename (uuid + original extension)
 *   4. Upload the buffer/stream to cloud storage
 *   5. Return the CDN URL
 *   6. Optionally strip EXIF metadata before storing
 * ─────────────────────────────────────────────────────────────────────────────
 */
export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file");

  if (!file || typeof file === "string") {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "A file field is required", status: 400 } },
      { status: 400 }
    );
  }

  const blob = file as File;
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedTypes.includes(blob.type)) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Only JPEG, PNG, WebP, and GIF images are accepted", status: 400 } },
      { status: 400 }
    );
  }

  if (blob.size > 5 * 1024 * 1024) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "File size must be under 5 MB", status: 400 } },
      { status: 400 }
    );
  }

  // ── Stub: replace this block with real cloud upload ──────────────────────
  const placeholderUrl = `https://placehold.co/1200x630/e2e8f0/64748b?text=${encodeURIComponent(blob.name)}`;
  // ─────────────────────────────────────────────────────────────────────────

  return NextResponse.json({ success: true, url: placeholderUrl, filename: blob.name, size: blob.size });
}
