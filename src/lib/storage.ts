import { requireSupabase } from '@/lib/supabase';

export const MAX_IMAGE_FILE_BYTES = 15 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const EXT_BY_TYPE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export interface ImageResizeOptions {
  width: number;
  height: number;
  focusY?: number;
}

export interface CropRect {
  sx: number;
  sy: number;
  sWidth: number;
  sHeight: number;
}

function createUniqueId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID();
  }
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.getRandomValues === 'function'
  ) {
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return Math.random().toString(36).slice(2, 12);
}

export function validateImageFile(file: File): void {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Format file harus berupa JPG, PNG, atau WebP.');
  }
  if (file.size > MAX_IMAGE_FILE_BYTES) {
    throw new Error('Ukuran file maksimal 15 MB.');
  }
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Gagal membaca file gambar.'));
    };
    img.src = objectUrl;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

async function exportCanvasFile(
  canvas: HTMLCanvasElement,
  fallbackFile: File,
): Promise<File> {
  const webpBlob = await canvasToBlob(canvas, 'image/webp', 0.85);
  if (webpBlob) {
    return new File([webpBlob], 'image.webp', { type: 'image/webp' });
  }

  const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', 0.88);
  if (jpegBlob) {
    return new File([jpegBlob], 'image.jpg', { type: 'image/jpeg' });
  }

  return fallbackFile;
}

export async function cropImageToFile(
  file: File,
  crop: CropRect,
  targetWidth: number,
  targetHeight: number,
): Promise<File> {
  const img = await loadImageFromFile(file);
  const srcWidth = img.naturalWidth || targetWidth;
  const srcHeight = img.naturalHeight || targetHeight;

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) return file;

  const sx = Math.max(0, Math.min(crop.sx, srcWidth - 1));
  const sy = Math.max(0, Math.min(crop.sy, srcHeight - 1));
  const sWidth = Math.max(1, Math.min(crop.sWidth, srcWidth - sx));
  const sHeight = Math.max(1, Math.min(crop.sHeight, srcHeight - sy));

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, targetWidth, targetHeight);

  return exportCanvasFile(canvas, file);
}

export async function resizeImageFile(
  file: File,
  { width, height, focusY = 0.25 }: ImageResizeOptions,
): Promise<File> {
  const img = await loadImageFromFile(file);
  const srcWidth = img.naturalWidth || width;
  const srcHeight = img.naturalHeight || height;

  if (
    file.type === 'image/webp' &&
    srcWidth === width &&
    srcHeight === height
  ) {
    return file;
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return file;

  const targetRatio = width / height;
  const srcRatio = srcWidth / srcHeight;

  let sx = 0;
  let sy = 0;
  let sWidth = srcWidth;
  let sHeight = srcHeight;

  if (srcRatio > targetRatio) {
    sWidth = srcHeight * targetRatio;
    sx = (srcWidth - sWidth) / 2;
  } else if (srcRatio < targetRatio) {
    sHeight = srcWidth / targetRatio;
    sy = (srcHeight - sHeight) * focusY;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, width, height);

  return exportCanvasFile(canvas, file);
}

export async function uploadImageToBucket(
  bucket: string,
  file: File,
  resize?: ImageResizeOptions,
): Promise<{ storagePath: string; publicUrl: string }> {
  validateImageFile(file);
  const preparedFile = resize ? await resizeImageFile(file, resize) : file;

  const client = requireSupabase();
  const ext = EXT_BY_TYPE[preparedFile.type] ?? 'webp';
  const storagePath = `${Date.now()}-${createUniqueId()}.${ext}`;

  const { error: uploadError } = await client.storage
    .from(bucket)
    .upload(storagePath, preparedFile, {
      cacheControl: '3600',
      contentType: preparedFile.type,
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Gagal mengunggah gambar: ${uploadError.message}`);
  }

  const { data } = client.storage.from(bucket).getPublicUrl(storagePath);
  return { storagePath, publicUrl: data.publicUrl };
}

export async function removeFromBucket(
  bucket: string,
  storagePath?: string,
): Promise<void> {
  if (!storagePath) return;
  const client = requireSupabase();
  await client.storage.from(bucket).remove([storagePath]);
}
