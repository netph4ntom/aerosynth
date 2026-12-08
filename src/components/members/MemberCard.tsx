import { useState } from 'react';
import clsx from 'clsx';
import { Pencil, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { Member } from '@/types';

interface MemberCardProps {
  member: Member;
  isAdmin?: boolean;
  isDeleting?: boolean;
  onSelect: (triggerEl: HTMLButtonElement) => void;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export function MemberCard({
  member,
  isAdmin = false,
  isDeleting = false,
  onSelect,
  onEdit,
  onDelete,
  className,
}: MemberCardProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const coverPhoto = member.photos?.[0]?.url ?? member.photo;
  const showPhoto = Boolean(coverPhoto) && failedSrc !== coverPhoto;

  return (
    <Card interactive className={clsx('relative overflow-hidden p-2', className)}>
      <button
        type="button"
        onClick={(event) => onSelect(event.currentTarget)}
        aria-label={`Lihat profil ${member.name}`}
        className="block w-full cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
      >
        <figure>
          <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-2">
            {showPhoto ? (
              <img
                src={coverPhoto}
                alt={`Foto ${member.name}`}
                loading="lazy"
                decoding="async"
                onError={() => setFailedSrc(coverPhoto ?? null)}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div
                aria-label={`Avatar inisial ${member.name}`}
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-2 via-surface to-gold-soft"
              >
                <span className="font-display text-2xl font-bold tracking-wider text-gold">
                  {getInitials(member.name)}
                </span>
              </div>
            )}
          </div>
          <figcaption className="truncate px-2 pt-2.5 pb-1 text-center text-sm font-medium text-text">
            {member.name}
          </figcaption>
        </figure>
      </button>

      {isAdmin && (
        <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
          <button
            type="button"
            onClick={onEdit}
            disabled={isDeleting}
            aria-label={`Edit ${member.name}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-black/65 text-white backdrop-blur transition-colors hover:bg-gold hover:text-bg disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            aria-label={`Hapus ${member.name}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md bg-black/65 text-white backdrop-blur transition-colors hover:bg-red-600 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </Card>
  );
}
