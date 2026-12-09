import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { ImagePlus } from 'lucide-react';
import type { CropPreset } from '@/lib/cropMath';
import { validateImageFile } from '@/lib/storage';
import { ImageCropModal, type CropQueueItem } from './ImageCropModal';

interface ImageFileFieldProps {
  id: string;
  initialPreview?: string | null;
  emptyTitle: string;
  emptyHint?: string;
  changeLabel?: string;
  emptyLabel?: string;
  previewAspect?: '4/3' | '4/5';
  cropPreset?: CropPreset;
  onSelectFile: (file: File | null) => void;
  onValidationError: (message: string) => void;
  onCropOpenChange?: (isOpen: boolean) => void;
}

export function ImageFileField({
  id,
  initialPreview = null,
  emptyTitle,
  emptyHint = 'JPG, PNG, atau WebP · Maks 15 MB',
  changeLabel = 'Klik untuk memilih gambar lain',
  emptyLabel = 'Telusuri file di perangkat',
  previewAspect = '4/3',
  cropPreset,
  onSelectFile,
  onValidationError,
  onCropOpenChange,
}: ImageFileFieldProps) {
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cropItem, setCropItem] = useState<CropQueueItem | null>(null);
  const previewRef = useRef<string | null>(null);
  const cropItemRef = useRef<CropQueueItem | null>(null);

  useEffect(() => {
    cropItemRef.current = cropItem;
    onCropOpenChange?.(cropItem !== null);
  }, [cropItem, onCropOpenChange]);

  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
      if (cropItemRef.current) URL.revokeObjectURL(cropItemRef.current.sourceUrl);
    };
  }, []);

  const activePreview = previewUrl ?? initialPreview;

  const commitFile = (file: File, displayName: string) => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    const nextUrl = URL.createObjectURL(file);
    previewRef.current = nextUrl;
    setPreviewUrl(nextUrl);
    setSelectedName(displayName);
    onValidationError('');
    onSelectFile(file);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      validateImageFile(file);
      if (cropPreset) {
        if (cropItemRef.current) URL.revokeObjectURL(cropItemRef.current.sourceUrl);
        setCropItem({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          sourceUrl: URL.createObjectURL(file),
        });
        onValidationError('');
        return;
      }
      commitFile(file, file.name);
    } catch (error) {
      setSelectedName(null);
      onSelectFile(null);
      onValidationError(
        error instanceof Error ? error.message : 'File tidak valid.',
      );
    }
  };

  return (
    <>
      <label
        htmlFor={id}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-bg p-3.5 text-center transition-colors hover:border-gold/60"
      >
        {activePreview ? (
          <img
            src={activePreview}
            alt="Pratinjau gambar"
            className={clsx(
              'rounded-lg object-cover',
              previewAspect === '4/5'
                ? 'aspect-[4/5] w-36 object-top'
                : 'aspect-[4/3] w-full',
            )}
          />
        ) : (
          <div className="py-5 text-muted">
            <ImagePlus
              className="mx-auto mb-1.5 h-7 w-7 text-gold"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-text">{emptyTitle}</p>
            <p className="mt-1 text-xs text-muted">{emptyHint}</p>
          </div>
        )}
        <span className="text-xs font-medium text-gold">
          {selectedName ?? (activePreview ? changeLabel : emptyLabel)}
        </span>
      </label>

      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleChange}
        className="sr-only"
      />

      {cropItem && cropPreset && (
        <ImageCropModal
          key={cropItem.id}
          item={cropItem}
          preset={cropPreset}
          onCancel={() => {
            URL.revokeObjectURL(cropItem.sourceUrl);
            setCropItem(null);
          }}
          onConfirm={(croppedFile) => {
            const displayName = cropItem.file.name;
            URL.revokeObjectURL(cropItem.sourceUrl);
            setCropItem(null);
            commitFile(croppedFile, displayName);
          }}
        />
      )}
    </>
  );
}
