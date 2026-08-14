import type { UserImage } from "@/lib/types";

const MAX_WIDTH = 1600;
const MAX_HEIGHT = 1600;
const JPEG_QUALITY = 0.82;
const MAX_BYTES_PER_IMAGE = 300 * 1024; // 300 KB after compression

/**
 * Load a file into an HTMLImageElement so we can draw + measure it.
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

/**
 * Compress a user-uploaded image to a manageable size for embedding.
 * Returns a data URI JPEG.
 */
export async function compressImage(file: File, label: string): Promise<UserImage> {
  const img = await loadImage(file);
  let { naturalWidth: w, naturalHeight: h } = img;
  const scale = Math.min(MAX_WIDTH / w, MAX_HEIGHT / h, 1);
  w = Math.round(w * scale);
  h = Math.round(h * scale);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D unavailable");
  ctx.drawImage(img, 0, 0, w, h);

  // Try progressively lower quality until we fit the byte cap.
  let quality = JPEG_QUALITY;
  let dataUri = canvas.toDataURL("image/jpeg", quality);
  while (dataUri.length * 0.75 > MAX_BYTES_PER_IMAGE && quality > 0.35) {
    quality -= 0.1;
    dataUri = canvas.toDataURL("image/jpeg", quality);
  }

  return {
    id: `img_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    label: label.trim() || "photo",
    dataUri,
    width: w,
    height: h,
    bytes: Math.round(dataUri.length * 0.75),
  };
}

/**
 * After the API returns HTML with `{{USER_IMAGE_<id>}}` placeholders,
 * swap them for the actual data URIs. Also cleans up any leftover
 * placeholders (model might have hallucinated an id) by replacing with
 * a neutral SVG placeholder.
 */
export function embedUserImages(html: string, images: UserImage[]): string {
  let out = html;
  const byId = new Map(images.map((i) => [i.id, i]));
  out = out.replace(/\{\{USER_IMAGE_([A-Za-z0-9_-]+)\}\}/g, (_full, id: string) => {
    const img = byId.get(id);
    if (img) return img.dataUri;
    // Fallback: use first image if the model got the id wrong but images exist,
    // otherwise a 1×1 transparent PNG.
    if (images.length > 0) return images[0].dataUri;
    return "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
  });
  return out;
}
