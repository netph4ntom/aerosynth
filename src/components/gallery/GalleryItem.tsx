import { useState } from 'react';
import clsx from 'clsx';
import { Pencil, Trash2 } from 'lucide-react';
import type { GalleryPhoto } from '@/types';

interface GalleryItemProps {
  photo: GalleryPhoto;
  isAdmin: boolean;
  isDeleting?: boolean;
  onOpen: (triggerEl: HTMLButtonElement) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function GalleryItem({
  photo,
  isAdmin,
  isDeleting = false,
  onOpen,
  onEdit,
  onDelete,
}: GalleryItemProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="group relative overflow-hidden rounded-lg border border-border/60 bg-surface-2">
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-label={`Lihat foto: ${photo.alt}`}
        className="block w-full cursor-pointer focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {!isLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-surface-2"
            />
          )}
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={clsx(
              'h-full w-full object-cover transition duration-300 group-hover:scale-105',
              isLoaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        </div>

        <span className="pointer-events-none absolute top-2 left-2 rounded-md bg-black/55 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
          {photo.date}
        </span>
      </button>

      {isAdmin && (
        <div className="absolute top-2 right-2 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onEdit}
            disabled={isDeleting}
            aria-label="Ganti foto"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-black/65 text-white backdrop-blur transition-colors hover:bg-gold hover:text-bg disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            aria-label="Hapus foto"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-black/65 text-white backdrop-blur transition-colors hover:bg-red-600 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
