import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ImagePlus, X } from 'lucide-react';
import { ImageCropModal, type CropQueueItem } from '@/components/ui/ImageCropModal';
import { MEMBER_CROP_PRESET } from '@/lib/cropMath';
import { validateImageFile } from '@/lib/storage';
import { MAX_MEMBER_PHOTOS } from '@/services/memberService';
import type { MemberPhoto } from '@/types';

export interface PendingPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

interface CropBatch {
  items: CropQueueItem[];
  index: number;
}

interface MultiPhotoPickerProps {
  keptPhotos: MemberPhoto[];
  pendingPhotos: PendingPhoto[];
  onRemoveKept: (index: number) => void;
  onAddPending: (items: PendingPhoto[]) => void;
  onRemovePending: (id: string) => void;
  onError: (message: string) => void;
  onCropOpenChange?: (isOpen: boolean) => void;
}

export function MultiPhotoPicker({
  keptPhotos,
  pendingPhotos,
  onRemoveKept,
  onAddPending,
  onRemovePending,
  onError,
  onCropOpenChange,
}: MultiPhotoPickerProps) {
  const [cropBatch, setCropBatch] = useState<CropBatch | null>(null);
  const pendingRef = useRef<PendingPhoto[]>(pendingPhotos);
  const cropBatchRef = useRef<CropBatch | null>(cropBatch);

  useEffect(() => {
    pendingRef.current = pendingPhotos;
  }, [pendingPhotos]);

  useEffect(() => {
    cropBatchRef.current = cropBatch;
    onCropOpenChange?.(cropBatch !== null);
  }, [cropBatch, onCropOpenChange]);

  useEffect(() => {
    return () => {
      pendingRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      cropBatchRef.current?.items.forEach((item) =>
        URL.revokeObjectURL(item.sourceUrl),
      );
    };
  }, []);

  const totalCount = keptPhotos.length + pendingPhotos.length;
  const remaining = MAX_MEMBER_PHOTOS - totalCount;

  const handleFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = '';
    if (files.length === 0) return;

    if (files.length > remaining) {
      onError(`Maksimal ${MAX_MEMBER_PHOTOS} foto per anggota.`);
    }

    const queue: CropQueueItem[] = [];
    for (const file of files.slice(0, remaining)) {
      try {
        validateImageFile(file);
        queue.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          sourceUrl: URL.createObjectURL(file),
        });
      } catch (error) {
        onError(error instanceof Error ? error.message : 'File tidak valid.');
      }
    }

    if (queue.length > 0) {
      if (files.length <= remaining) onError('');
      setCropBatch({ items: queue, index: 0 });
    }
  };

  const advanceCropBatch = (current: CropBatch) => {
    const nextIndex = current.index + 1;
    setCropBatch(nextIndex < current.items.length ? { ...current, index: nextIndex } : null);
  };

  const activeCropItem = cropBatch ? cropBatch.items[cropBatch.index] : null;

  const thumbItems = [
    ...keptPhotos.map((photo, index) => ({
      key: photo.url,
      url: photo.url,
      isPending: false,
      label: `Hapus foto ${index + 1}`,
      onRemove: () => onRemoveKept(index),
    })),
    ...pendingPhotos.map((item) => ({
      key: item.id,
      url: item.previewUrl,
      isPending: true,
      label: 'Hapus foto pilihan',
      onRemove: () => {
        URL.revokeObjectURL(item.previewUrl);
        onRemovePending(item.id);
      },
    })),
  ];

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-text">
          Foto Anggota ({totalCount}/{MAX_MEMBER_PHOTOS})
        </span>
        <span className="text-[11px] text-muted">
          Foto pertama jadi sampul kartu
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
        {thumbItems.map((item, index) => (
          <div
            key={item.key}
            className={clsx(
              'relative aspect-[4/5] overflow-hidden rounded-lg border bg-bg',
              item.isPending ? 'border-gold/50' : 'border-border',
            )}
          >
            <img
              src={item.url}
              alt={`Foto ${index + 1}`}
              className="h-full w-full object-cover object-top"
            />
            {index === 0 && (
              <span className="absolute bottom-1 left-1 rounded bg-gold px-1.5 py-0.5 text-[9px] font-bold text-bg">
                Sampul
              </span>
            )}
            <button
              type="button"
              onClick={item.onRemove}
              aria-label={item.label}
              className="absolute top-1 right-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-red-600"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}

        {remaining > 0 && (
          <label
            htmlFor="member-multi-photo"
            className="flex aspect-[4/5] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-border bg-bg text-muted transition-colors hover:border-gold/60 hover:text-gold"
          >
            <ImagePlus className="h-5 w-5" aria-hidden="true" />
            <span className="text-[10px] font-medium">Tambah</span>
            <input
              id="member-multi-photo"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFilesChange}
              className="sr-only"
            />
          </label>
        )}
      </div>

      {cropBatch && activeCropItem && (
        <ImageCropModal
          key={activeCropItem.id}
          item={activeCropItem}
          preset={MEMBER_CROP_PRESET}
          stepLabel={
            cropBatch.items.length > 1
              ? `Foto ${cropBatch.index + 1} dari ${cropBatch.items.length}`
              : undefined
          }
          onCancel={() => {
            URL.revokeObjectURL(activeCropItem.sourceUrl);
            advanceCropBatch(cropBatch);
          }}
          onConfirm={(croppedFile) => {
            URL.revokeObjectURL(activeCropItem.sourceUrl);
            onAddPending([
              {
                id: activeCropItem.id,
                file: croppedFile,
                previewUrl: URL.createObjectURL(croppedFile),
              },
            ]);
            advanceCropBatch(cropBatch);
          }}
        />
      )}
    </div>
  );
}
