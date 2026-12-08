import { removeFromBucket, uploadImageToBucket, validateImageFile } from '@/lib/storage';
import { requireSupabase } from '@/lib/supabase';
import type { GalleryPhoto } from '@/types';

const GALLERY_TABLE = 'gallery_photos';
const GALLERY_BUCKET = 'gallery';
const GALLERY_IMAGE_SIZE = { width: 1200, height: 900, focusY: 0.25 };

const MONTH_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const;

interface GalleryPhotoRow {
  id: string;
  image_url: string;
  storage_path: string;
  created_at: string;
}

function formatGalleryDate(isoString: string): string {
  const parsed = new Date(isoString);
  if (Number.isNaN(parsed.getTime())) return 'Baru';
  const month = MONTH_SHORT_ID[parsed.getMonth()] ?? 'Jan';
  return `${month} ${parsed.getFullYear()}`;
}

function mapRowToPhoto(row: GalleryPhotoRow): GalleryPhoto {
  const date = formatGalleryDate(row.created_at);
  return {
    id: row.id,
    src: row.image_url,
    alt: `Dokumentasi kegiatan Aerosynth (${date})`,
    date,
    storagePath: row.storage_path,
  };
}

export { validateImageFile as validateGalleryFile };

export async function fetchGalleryPhotos(): Promise<GalleryPhoto[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from(GALLERY_TABLE)
    .select('id, image_url, storage_path, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Gagal memuat galeri: ${error.message}`);
  }

  return ((data ?? []) as GalleryPhotoRow[]).map(mapRowToPhoto);
}

export async function uploadGalleryPhoto(file: File): Promise<GalleryPhoto> {
  const client = requireSupabase();
  const { storagePath, publicUrl } = await uploadImageToBucket(
    GALLERY_BUCKET,
    file,
    GALLERY_IMAGE_SIZE,
  );

  const { data, error } = await client
    .from(GALLERY_TABLE)
    .insert({ image_url: publicUrl, storage_path: storagePath })
    .select('id, image_url, storage_path, created_at')
    .single();

  if (error) {
    await removeFromBucket(GALLERY_BUCKET, storagePath);
    throw new Error(`Gagal menyimpan data foto: ${error.message}`);
  }

  return mapRowToPhoto(data as GalleryPhotoRow);
}

export async function replaceGalleryPhoto(
  photo: GalleryPhoto,
  newFile: File,
): Promise<GalleryPhoto> {
  const client = requireSupabase();
  const { storagePath, publicUrl } = await uploadImageToBucket(
    GALLERY_BUCKET,
    newFile,
    GALLERY_IMAGE_SIZE,
  );

  const { data, error } = await client
    .from(GALLERY_TABLE)
    .update({ image_url: publicUrl, storage_path: storagePath })
    .eq('id', photo.id)
    .select('id, image_url, storage_path, created_at')
    .single();

  if (error) {
    await removeFromBucket(GALLERY_BUCKET, storagePath);
    throw new Error(`Gagal memperbarui foto: ${error.message}`);
  }

  await removeFromBucket(GALLERY_BUCKET, photo.storagePath);
  return mapRowToPhoto(data as GalleryPhotoRow);
}

export async function deleteGalleryPhoto(photo: GalleryPhoto): Promise<void> {
  const client = requireSupabase();
  const { error } = await client
    .from(GALLERY_TABLE)
    .delete()
    .eq('id', photo.id);

  if (error) {
    throw new Error(`Gagal menghapus foto: ${error.message}`);
  }

  await removeFromBucket(GALLERY_BUCKET, photo.storagePath);
}
