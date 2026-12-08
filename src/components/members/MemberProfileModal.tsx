import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import type { Member } from '@/types';
import { MemberPhotoSlider } from './MemberPhotoSlider';
import { SocialLinks } from './SocialLinks';

interface MemberProfileModalProps {
  member: Member;
  returnFocusTo: HTMLElement | null;
  onClose: () => void;
}

export function MemberProfileModal({
  member,
  returnFocusTo,
  onClose,
}: MemberProfileModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogCardRef = useRef<HTMLDivElement>(null);

  const photoUrls =
    member.photos && member.photos.length > 0
      ? member.photos.map((item) => item.url)
      : member.photo
        ? [member.photo]
        : [];

  useLockBodyScroll(true);

  useEffect(() => {
    if (closeBtnRef.current && closeBtnRef.current.offsetParent !== null) {
      closeBtnRef.current.focus();
    } else {
      dialogCardRef.current?.focus();
    }
    return () => returnFocusTo?.focus();
  }, [returnFocusTo]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Profil ${member.name}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs motion-safe:animate-lightbox-in"
    >
      <div
        ref={dialogCardRef}
        tabIndex={-1}
        className="grid max-h-[85vh] w-full max-w-sm overflow-y-auto rounded-2xl border border-border bg-surface shadow-2xl focus:outline-none sm:max-w-md md:max-w-3xl md:grid-cols-[1.05fr_1fr] md:overflow-hidden"
      >
        <MemberPhotoSlider memberName={member.name} photoUrls={photoUrls} />

        <div className="flex flex-col justify-between p-4 sm:p-5 md:p-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-widest text-gold uppercase sm:text-[11px]">
                  Aerosynth • TRK 2024
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-text uppercase sm:text-xl md:mt-1 md:text-2xl">
                  {member.name}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup profil"
                className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:flex"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed whitespace-pre-line text-muted sm:text-sm md:mt-4">
              {member.bio?.trim() ||
                'Mahasiswa Teknologi Rekayasa Komputer angkatan 2024.'}
            </p>
          </div>

          <SocialLinks memberName={member.name} socials={member.socials} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
