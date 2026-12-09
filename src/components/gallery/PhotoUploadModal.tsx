import { useState } from 'react';
import { ImageFileField } from '@/components/ui/ImageFileField';
import { Modal } from '@/components/ui/Modal';
import { GALLERY_CROP_PRESET } from '@/lib/cropMath';
import type { GalleryPhoto } from '@/types';

interface PhotoUploadModalProps {
  editingPhoto: GalleryPhoto | null;
  onClose: () => void;
  onSubmit: (file: File) => Promise<void>;
}

export function PhotoUploadModal({
  editingPhoto,
  onClose,
  onSubmit,
}: PhotoUploadModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isCropping, setIsCropping] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = editingPhoto !== null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFile) {
      setErrorMsg('Pilih file gambar terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await onSubmit(selectedFile);
      onClose();
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Gagal menyimpan foto.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen
      title={isEditing ? 'Ganti Foto' : 'Upload Foto'}
      ariaLabel={isEditing ? 'Ganti foto galeri' : 'Upload foto galeri'}
      disableClose={isSubmitting || isCropping}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <ImageFileField
          id="gallery-file-input"
          initialPreview={editingPhoto?.src ?? null}
          emptyTitle="Pilih file gambar"
          cropPreset={GALLERY_CROP_PRESET}
          onSelectFile={setSelectedFile}
          onValidationError={setErrorMsg}
          onCropOpenChange={setIsCropping}
        />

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
            onClick={onClose}
            disabled={isSubmitting}
            className="cursor-pointer rounded-lg border border-border px-4 py-2 text-xs font-medium text-text transition-colors hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !selectedFile}
            className="cursor-pointer rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            {isSubmitting
              ? 'Mengunggah...'
              : isEditing
                ? 'Simpan Perubahan'
                : 'Upload Foto'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
