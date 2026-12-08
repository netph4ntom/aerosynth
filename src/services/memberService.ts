import { removeFromBucket, uploadImageToBucket } from '@/lib/storage';
import { requireSupabase } from '@/lib/supabase';
import type { Member, MemberPhoto, MemberSocials } from '@/types';

const MEMBERS_TABLE = 'members';
const MEMBERS_BUCKET = 'members';
export const MAX_MEMBER_PHOTOS = 5;
const MEMBER_IMAGE_SIZE = { width: 800, height: 1000, focusY: 0.2 };

interface StoredMemberPhoto {
  url: string;
  storage_path?: string;
}

interface MemberRow {
  id: string;
  name: string;
  photo_url: string | null;
  storage_path: string | null;
  bio?: string | null;
  photos?: StoredMemberPhoto[] | null;
  socials?: MemberSocials | null;
}

export interface MemberInput {
  name: string;
  bio: string;
  socials: MemberSocials;
  keptPhotos: MemberPhoto[];
  newFiles: File[];
}

const SOCIAL_HOSTS: Record<keyof MemberSocials, string> = {
  instagram: 'https://instagram.com/',
  linkedin: 'https://linkedin.com/in/',
  github: 'https://github.com/',
};

export function normalizeSocialUrl(
  raw: string | undefined,
  platform: keyof MemberSocials,
): string | undefined {
  const trimmed = raw?.trim() ?? '';
  if (!trimmed) return undefined;

  let candidate = trimmed;
  if (trimmed.startsWith('@')) {
    candidate = `${SOCIAL_HOSTS[platform]}${trimmed.slice(1)}`;
  } else if (!/^https?:\/\//i.test(trimmed)) {
    candidate = trimmed.includes('.')
      ? `https://${trimmed}`
      : `${SOCIAL_HOSTS[platform]}${trimmed}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function sanitizeSocials(socials?: MemberSocials | null): MemberSocials {
  if (!socials) return {};
  return {
    instagram: normalizeSocialUrl(socials.instagram, 'instagram'),
    linkedin: normalizeSocialUrl(socials.linkedin, 'linkedin'),
    github: normalizeSocialUrl(socials.github, 'github'),
  };
}

function mapRowToMember(row: MemberRow): Member {
  const rawPhotos = Array.isArray(row.photos) ? row.photos : [];
  const photos: MemberPhoto[] = rawPhotos
    .filter((item) => Boolean(item?.url))
    .map((item) => ({
      url: item.url,
      storagePath: item.storage_path || undefined,
    }));

  if (photos.length === 0 && row.photo_url) {
    photos.push({
      url: row.photo_url,
      storagePath: row.storage_path ?? undefined,
    });
  }

  return {
    id: row.id,
    name: row.name,
    photo: photos[0]?.url ?? row.photo_url ?? undefined,
    storagePath: photos[0]?.storagePath ?? row.storage_path ?? undefined,
    photos,
    bio: row.bio ?? undefined,
    socials: sanitizeSocials(row.socials),
  };
}

async function uploadMemberFiles(files: File[]): Promise<MemberPhoto[]> {
  const uploaded: MemberPhoto[] = [];
  try {
    for (const file of files) {
      const result = await uploadImageToBucket(
        MEMBERS_BUCKET,
        file,
        MEMBER_IMAGE_SIZE,
      );
      uploaded.push({ url: result.publicUrl, storagePath: result.storagePath });
    }
    return uploaded;
  } catch (error) {
    await Promise.all(
      uploaded.map((item) => removeFromBucket(MEMBERS_BUCKET, item.storagePath)),
    );
    throw error;
  }
}

function toStoredPhotos(photos: MemberPhoto[]): StoredMemberPhoto[] {
  return photos.map((item) => ({
    url: item.url,
    storage_path: item.storagePath,
  }));
}

export async function fetchMembers(): Promise<Member[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from(MEMBERS_TABLE)
    .select('id, name, photo_url, storage_path, bio, photos, socials')
    .order('name', { ascending: true });

  if (error) {
    throw new Error(`Gagal memuat data anggota: ${error.message}`);
  }

  return ((data ?? []) as MemberRow[]).map(mapRowToMember);
}

export async function createMember(input: MemberInput): Promise<Member> {
  const trimmedName = input.name.trim();
  if (!trimmedName) throw new Error('Nama anggota wajib diisi.');
  if (input.newFiles.length > MAX_MEMBER_PHOTOS) {
    throw new Error(`Maksimal ${MAX_MEMBER_PHOTOS} foto per anggota.`);
  }

  const client = requireSupabase();
  const uploaded = await uploadMemberFiles(input.newFiles);
  const socials = sanitizeSocials(input.socials);

  const { data, error } = await client
    .from(MEMBERS_TABLE)
    .insert({
      name: trimmedName,
      bio: input.bio.trim() || null,
      socials,
      photos: toStoredPhotos(uploaded),
      photo_url: uploaded[0]?.url ?? null,
      storage_path: uploaded[0]?.storagePath ?? null,
    })
    .select('id, name, photo_url, storage_path, bio, photos, socials')
    .single();

  if (error) {
    await Promise.all(
      uploaded.map((item) => removeFromBucket(MEMBERS_BUCKET, item.storagePath)),
    );
    throw new Error(`Gagal menambahkan anggota: ${error.message}`);
  }

  return mapRowToMember(data as MemberRow);
}

export async function updateMember(
  member: Member,
  input: MemberInput,
): Promise<Member> {
  const trimmedName = input.name.trim();
  if (!trimmedName) throw new Error('Nama anggota wajib diisi.');
  if (input.keptPhotos.length + input.newFiles.length > MAX_MEMBER_PHOTOS) {
    throw new Error(`Maksimal ${MAX_MEMBER_PHOTOS} foto per anggota.`);
  }

  const client = requireSupabase();
  const uploaded = await uploadMemberFiles(input.newFiles);
  const nextPhotos = [...input.keptPhotos, ...uploaded];
  const socials = sanitizeSocials(input.socials);

  const { data, error } = await client
    .from(MEMBERS_TABLE)
    .update({
      name: trimmedName,
      bio: input.bio.trim() || null,
      socials,
      photos: toStoredPhotos(nextPhotos),
      photo_url: nextPhotos[0]?.url ?? null,
      storage_path: nextPhotos[0]?.storagePath ?? null,
    })
    .eq('id', member.id)
    .select('id, name, photo_url, storage_path, bio, photos, socials')
    .single();

  if (error) {
    await Promise.all(
      uploaded.map((item) => removeFromBucket(MEMBERS_BUCKET, item.storagePath)),
    );
    throw new Error(`Gagal memperbarui data anggota: ${error.message}`);
  }

  const keptPaths = new Set(
    input.keptPhotos.map((item) => item.storagePath).filter(Boolean),
  );
  const previousPaths = new Set([
    ...(member.photos?.map((item) => item.storagePath) ?? []),
    member.storagePath,
  ]);

  await Promise.all(
    Array.from(previousPaths)
      .filter((path): path is string => Boolean(path) && !keptPaths.has(path))
      .map((path) => removeFromBucket(MEMBERS_BUCKET, path)),
  );

  return mapRowToMember(data as MemberRow);
}

export async function deleteMember(member: Member): Promise<void> {
  const client = requireSupabase();
  const { error } = await client
    .from(MEMBERS_TABLE)
    .delete()
    .eq('id', member.id);

  if (error) {
    throw new Error(`Gagal menghapus anggota: ${error.message}`);
  }

  const paths = new Set(
    [
      ...(member.photos?.map((item) => item.storagePath) ?? []),
      member.storagePath,
    ].filter((path): path is string => Boolean(path)),
  );

  await Promise.all(
    Array.from(paths).map((path) => removeFromBucket(MEMBERS_BUCKET, path)),
  );
}
