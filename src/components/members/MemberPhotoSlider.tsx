import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MemberPhotoSliderProps {
  memberName: string;
  photoUrls: string[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.length === 1
    ? parts[0].slice(0, 2).toUpperCase()
    : `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export function MemberPhotoSlider({
  memberName,
  photoUrls,
}: MemberPhotoSliderProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const total = photoUrls.length;
  const activeIndex = total > 0 ? slideIndex % total : 0;

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setSlideIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setSlideIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [total, handlePrev, handleNext]);

  const handlePointerUp = (clientX: number) => {
    if (pointerStartX.current === null) return;
    const deltaX = clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) handlePrev();
      else handleNext();
    }
  };

  return (
    <div className="relative mt-4 flex items-center justify-center md:mt-0 md:block">
      <div
        onPointerDown={(event) => {
          pointerStartX.current = event.clientX;
        }}
        onPointerUp={(event) => handlePointerUp(event.clientX)}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        className="relative aspect-[4/5] w-48 touch-pan-y overflow-hidden rounded-xl bg-surface-2 sm:w-56 md:w-full md:rounded-none"
      >
        {total > 0 ? (
          <img
            src={photoUrls[activeIndex]}
            alt={`Foto ${memberName} (${activeIndex + 1} dari ${total})`}
            draggable={false}
            className="h-full w-full object-contain select-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-2 via-surface to-gold-soft">
            <span className="font-display text-5xl font-bold text-gold">
              {getInitials(memberName)}
            </span>
          </div>
        )}

        {total > 1 && (
          <>
            <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur md:top-3 md:left-3 md:px-2.5 md:py-1 md:text-xs">
              {activeIndex + 1} / {total}
            </span>
            <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5 md:bottom-3">
              {photoUrls.map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setSlideIndex(index)}
                  aria-label={`Lihat foto ${index + 1}`}
                  className={clsx(
                    'h-2 cursor-pointer rounded-full transition-all',
                    index === activeIndex
                      ? 'w-5 bg-gold'
                      : 'w-2 bg-white/55 hover:bg-white',
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto sebelumnya"
            className="absolute top-1/2 left-3 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-2 text-text shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-bg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:left-2.5 md:border-transparent md:bg-black/60 md:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto berikutnya"
            className="absolute top-1/2 right-3 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-2 text-text shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-bg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:right-2.5 md:border-transparent md:bg-black/60 md:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
}
