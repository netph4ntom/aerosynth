import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import type { GalleryPhoto } from '@/types';

interface UseLightboxControlsOptions {
  isOpen: boolean;
  activeIndex: number | null;
  photos: GalleryPhoto[];
  dialogRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  returnFocusTo: HTMLElement | null;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function useLightboxControls({
  isOpen,
  activeIndex,
  photos,
  dialogRef,
  closeButtonRef,
  returnFocusTo,
  onPrev,
  onNext,
  onClose,
}: UseLightboxControlsOptions): void {
  const wasOpenRef = useRef(false);
  const total = photos.length;

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      closeButtonRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      returnFocusTo?.focus();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, closeButtonRef, returnFocusTo]);

  useEffect(() => {
    if (!isOpen || activeIndex === null || total <= 1) return;
    new Image().src = photos[(activeIndex - 1 + total) % total].src;
    new Image().src = photos[(activeIndex + 1) % total].src;
  }, [isOpen, activeIndex, photos, total]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dialogRef, onClose, onPrev, onNext]);
}

