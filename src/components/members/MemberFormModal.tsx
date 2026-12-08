import { useEffect, useRef, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import type { MemberInput } from '@/services/memberService';
import type { Member, MemberPhoto, MemberSocials } from '@/types';
import { MultiPhotoPicker, type PendingPhoto } from './MultiPhotoPicker';
import { SocialInputs } from './SocialInputs';

interface MemberFormModalProps {
  editingMember: Member | null;
  onClose: () => void;
  onSubmit: (input: MemberInput) => Promise<void>;
}

export function MemberFormModal({
  editingMember,
  onClose,
  onSubmit,
}: MemberFormModalProps) {
  const [name, setName] = useState(editingMember?.name ?? '');
  const [bio, setBio] = useState(editingMember?.bio ?? '');
  const [socials, setSocials] = useState<MemberSocials>(
    editingMember?.socials ?? {},
  );
  const [keptPhotos, setKeptPhotos] = useState<MemberPhoto[]>(() => {
    if (editingMember?.photos && editingMember.photos.length > 0) {
      return editingMember.photos;
    }
    return editingMember?.photo
      ? [{ url: editingMember.photo, storagePath: editingMember.storagePath }]
      : [];
  });
  const [pendingPhotos, setPendingPhotos] = useState<PendingPhoto[]>([]);
  const [isCropping, setIsCropping] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  const isEditing = editingMember !== null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Nama anggota wajib diisi.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        bio,
        socials,
        keptPhotos,
        newFiles: pendingPhotos.map((item) => item.file),
      });
      onClose();
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Gagal menyimpan data anggota.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen
      title={isEditing ? 'Edit Anggota' : 'Tambah Anggota'}
      ariaLabel={isEditing ? 'Edit anggota kelas' : 'Tambah anggota kelas'}
      disableClose={isSubmitting || isCropping}
      onClose={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="max-h-[75vh] space-y-3.5 overflow-y-auto pr-1"
      >
        <div>
          <label
            htmlFor="member-name"
            className="mb-1 block text-xs font-medium text-text"
          >
            Nama Anggota
          </label>
          <input
            ref={nameInputRef}
            id="member-name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Contoh: Ahmad Fauzi"
            className="w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="member-bio"
            className="mb-1 block text-xs font-medium text-text"
          >
            Deskripsi Singkat (Opsional)
          </label>
          <textarea
            id="member-bio"
            rows={2}
            maxLength={280}
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            placeholder="Minat, keahlian, atau kutipan singkat..."
            className="w-full resize-none rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold focus:outline-none"
          />
        </div>

        <MultiPhotoPicker
          keptPhotos={keptPhotos}
          pendingPhotos={pendingPhotos}
          onRemoveKept={(index) =>
            setKeptPhotos((prev) => prev.filter((_, i) => i !== index))
          }
          onAddPending={(items) =>
            setPendingPhotos((prev) => [...prev, ...items])
          }
          onRemovePending={(id) =>
            setPendingPhotos((prev) => prev.filter((item) => item.id !== id))
          }
          onError={setErrorMsg}
          onCropOpenChange={setIsCropping}
        />

        <SocialInputs
          socials={socials}
          onChange={(key, value) =>
            setSocials((prev) => ({ ...prev, [key]: value }))
          }
        />

        {errorMsg && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400"
          >
            {errorMsg}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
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
            disabled={isSubmitting || !name.trim()}
            className="cursor-pointer rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            {isSubmitting ? 'Menyimpan...' : isEditing ? 'Simpan' : 'Tambah'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
