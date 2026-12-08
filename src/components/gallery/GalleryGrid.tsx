import { ImageOff } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import type { GalleryPhoto } from '@/types';
import { GalleryItem } from './GalleryItem';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  isLoading: boolean;
  isAdmin: boolean;
  deletingId: string | null;
  onSelect: (index: number, triggerEl: HTMLButtonElement) => void;
  onEdit: (photo: GalleryPhoto) => void;
  onDelete: (photo: GalleryPhoto) => void;
}

const SKELETON_IDS = ['sk-1', 'sk-2', 'sk-3', 'sk-4', 'sk-5', 'sk-6'] as const;

export function GalleryGrid({
  photos,
  isLoading,
  isAdmin,
  deletingId,
  onSelect,
  onEdit,
  onDelete,
}: GalleryGridProps) {
  if (isLoading) {
    return (
      <div
        aria-label="Memuat galeri"
        className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:grid-cols-3"
      >
        {SKELETON_IDS.map((id) => (
          <div
            key={id}
            className="aspect-[4/3] w-full animate-pulse rounded-lg bg-surface-2"
          />
        ))}
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <Card className="px-6 py-12 text-center">
        <ImageOff
          aria-hidden="true"
          className="mx-auto mb-3 h-8 w-8 text-muted"
        />
        <p className="text-sm font-medium text-text">
          Belum ada foto di galeri.
        </p>
        {isAdmin && (
          <p className="mt-1 text-xs text-muted">
            Klik tombol Upload Foto di atas untuk menambahkan dokumentasi pertama.
          </p>
        )}
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:grid-cols-3">
      {photos.map((photo, index) => (
        <Reveal key={photo.id} delayMs={(index % 3) * 70}>
          <GalleryItem
            photo={photo}
            isAdmin={isAdmin}
            isDeleting={deletingId === photo.id}
            onOpen={(triggerEl) => onSelect(index, triggerEl)}
            onEdit={() => onEdit(photo)}
            onDelete={() => onDelete(photo)}
          />
        </Reveal>
      ))}
    </div>
  );
}
