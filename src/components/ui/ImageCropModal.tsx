import { useState } from 'react';
import { RotateCcw, ZoomIn } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { useImageCropper } from '@/hooks/useImageCropper';
import {
  MEMBER_CROP_PRESET,
  computeSourceRect,
  type CropPreset,
} from '@/lib/cropMath';
import { cropImageToFile } from '@/lib/storage';

export interface CropQueueItem {
  id: string;
  file: File;
  sourceUrl: string;
}

interface ImageCropModalProps {
  item: CropQueueItem;
  preset?: CropPreset;
  stepLabel?: string;
  onCancel: () => void;
  onConfirm: (croppedFile: File) => void;
}

const GRID_CELLS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'] as const;

export function ImageCropModal({
  item,
  preset = MEMBER_CROP_PRESET,
  stepLabel,
  onCancel,
  onConfirm,
}: ImageCropModalProps) {
  const [isApplying, setIsApplying] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const {
    zoom,
    layout,
    handleImageLoad,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
    handleZoomChange,
    handleReset,
  } = useImageCropper(preset.frame);

  const handleApply = async () => {
    if (!layout) return;
    setErrorMsg('');
    setIsApplying(true);
    try {
      const rect = computeSourceRect(layout, preset.frame);
      const croppedFile = await cropImageToFile(
        item.file,
        rect,
        preset.target.width,
        preset.target.height,
      );
      onConfirm(croppedFile);
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Gagal memproses crop foto.',
      );
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <Modal
      isOpen
      title="Atur Crop Foto"
      subtitle={
        stepLabel
          ? `${stepLabel} · Geser & zoom rasio ${preset.label}`
          : `Geser & zoom untuk menyesuaikan posisi (${preset.label})`
      }
      disableClose={isApplying}
      onClose={onCancel}
    >
      <div className="space-y-4">
        <div
          onPointerDown={(event) => !isApplying && handlePointerDown(event)}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          style={{ width: preset.frame.width, height: preset.frame.height }}
          className="relative mx-auto cursor-grab touch-none overflow-hidden rounded-xl border-2 border-gold bg-bg select-none active:cursor-grabbing"
        >
          <img
            src={item.sourceUrl}
            alt="Area crop foto"
            draggable={false}
            onLoad={(event) =>
              handleImageLoad(
                event.currentTarget.naturalWidth,
                event.currentTarget.naturalHeight,
              )
            }
            style={
              layout
                ? {
                    width: layout.renderedW,
                    height: layout.renderedH,
                    left: layout.left,
                    top: layout.top,
                  }
                : undefined
            }
            className="pointer-events-none absolute max-w-none"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
          >
            {GRID_CELLS.map((cell) => (
              <div key={cell} className="border border-white/15" />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ZoomIn className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            aria-label="Zoom foto"
            onChange={(event) => handleZoomChange(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer accent-gold"
          />
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset posisi crop"
            title="Reset posisi"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border text-muted transition-colors hover:border-gold/60 hover:text-text focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400"
          >
            {errorMsg}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isApplying}
            className="cursor-pointer rounded-lg border border-border px-4 py-2 text-xs font-medium text-text transition-colors hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => void handleApply()}
            disabled={isApplying || !layout}
            className="cursor-pointer rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            {isApplying ? 'Memproses...' : 'Terapkan Crop'}
          </button>
        </div>
      </div>
    </Modal>
  );
}

