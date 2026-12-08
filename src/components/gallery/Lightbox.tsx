import { useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useLightboxControls } from '@/hooks/useLightboxControls';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import type { GalleryPhoto } from '@/types';

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  returnFocusTo: HTMLElement | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({
  photos,
  activeIndex,
  returnFocusTo,
  onChangeIndex,
  onClose,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pointerStartX = useRef<number | null>(null);

  const total = photos.length;
  const currentPhoto =
    activeIndex !== null && activeIndex >= 0 && activeIndex < total
      ? photos[activeIndex]
      : null;
  const isOpen = currentPhoto !== null;

  useLockBodyScroll(isOpen);

  const handlePrev = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex - 1 + total) % total);
  }, [activeIndex, total, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null || total <= 1) return;
    onChangeIndex((activeIndex + 1) % total);
  }, [activeIndex, total, onChangeIndex]);

  useLightboxControls({
    isOpen,
    activeIndex,
    photos,
    dialogRef,
    closeButtonRef,
    returnFocusTo,
    onPrev: handlePrev,
    onNext: handleNext,
    onClose,
  });

  if (!isOpen || activeIndex === null || !currentPhoto) return null;

  const handlePointerUp = (clientX: number) => {
    if (pointerStartX.current === null) return;
    const deltaX = clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) > 50) {
      if (deltaX > 0) handlePrev();
      else handleNext();
    }
  };

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Penampil foto"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs motion-safe:animate-lightbox-in"
    >
      <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-center justify-between">
        <div className="pointer-events-auto flex items-center gap-2 rounded-md bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
          <span>
            {activeIndex + 1} / {total}
          </span>
          <span aria-hidden="true" className="text-white/50">
            •
          </span>
          <span>{currentPhoto.date}</span>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="pointer-events-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-gold hover:text-bg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {total > 1 && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Foto sebelumnya"
          className="absolute left-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-gold hover:text-bg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:left-5 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      <figure
        onPointerDown={(event) => {
          pointerStartX.current = event.clientX;
        }}
        onPointerUp={(event) => handlePointerUp(event.clientX)}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
        className="flex max-h-[82vh] max-w-4xl touch-pan-y flex-col items-center"
      >
        <img
          src={currentPhoto.src}
          alt={currentPhoto.alt}
          draggable={false}
          className="max-h-[75vh] w-auto rounded-lg object-contain select-none"
        />
        <figcaption className="mt-3 max-w-2xl text-center text-xs text-white/80 sm:text-sm">
          {currentPhoto.alt}
        </figcaption>
      </figure>

      {total > 1 && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Foto berikutnya"
          className="absolute right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-gold hover:text-bg focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:right-5 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}
    </div>,
    document.body,
  );
}
