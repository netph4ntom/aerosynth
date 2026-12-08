import { useCallback, useEffect, useState } from 'react';
import { Lock, LogOut, Upload } from 'lucide-react';
import { AdminLoginModal } from '@/components/gallery/AdminLoginModal';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { Lightbox } from '@/components/gallery/Lightbox';
import { PhotoUploadModal } from '@/components/gallery/PhotoUploadModal';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { GALLERY_PHOTOS } from '@/data/gallery';
import { useAuth } from '@/hooks/useAuth';
import { isSupabaseConfigured } from '@/lib/supabase';
import {
  deleteGalleryPhoto,
  fetchGalleryPhotos,
  replaceGalleryPhoto,
  uploadGalleryPhoto,
} from '@/services/galleryService';
import type { GalleryPhoto } from '@/types';

interface LightboxState {
  index: number;
  trigger: HTMLElement | null;
}

export default function GalleryPage() {
  const { isAdmin, signIn, signOut } = useAuth();
  const [photos, setPhotos] = useState<GalleryPhoto[]>(
    isSupabaseConfigured ? [] : GALLERY_PHOTOS,
  );
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [errorMsg, setErrorMsg] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<GalleryPhoto | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let isMounted = true;

    fetchGalleryPhotos()
      .then((data) => {
        if (!isMounted) return;
        setPhotos(data);
        setErrorMsg('');
      })
      .catch((error) => {
        if (!isMounted) return;
        setErrorMsg(
          error instanceof Error ? error.message : 'Gagal memuat foto galeri.',
        );
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenPhoto = useCallback(
    (index: number, triggerEl: HTMLButtonElement) => {
      setLightbox({ index, trigger: triggerEl });
    },
    [],
  );

  const handleOpenUpload = () => {
    setEditingPhoto(null);
    setIsUploadOpen(true);
  };

  const handleEditPhoto = (photo: GalleryPhoto) => {
    setEditingPhoto(photo);
    setIsUploadOpen(true);
  };

  const handleSubmitPhoto = async (file: File) => {
    setErrorMsg('');
    if (editingPhoto) {
      const updated = await replaceGalleryPhoto(editingPhoto, file);
      setPhotos((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
      return;
    }
    const created = await uploadGalleryPhoto(file);
    setPhotos((prev) => [created, ...prev]);
  };

  const handleDeletePhoto = async (photo: GalleryPhoto) => {
    if (!window.confirm('Hapus foto ini secara permanen dari galeri?')) return;
    setErrorMsg('');
    setDeletingId(photo.id);
    try {
      await deleteGalleryPhoto(photo);
      setPhotos((prev) => prev.filter((item) => item.id !== photo.id));
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Gagal menghapus foto.',
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Container as="section" className="py-10 sm:py-14">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 motion-safe:animate-fade-up">
        <SectionTitle
          as="h1"
          title="Galeri Kelas"
          subtitle="Koleksi momen, praktikum, dan kebersamaan Aerosynth"
          className="mb-0"
        />

        {isSupabaseConfigured && (
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={handleOpenUpload}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gold px-3.5 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload Foto</span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-text transition-colors hover:border-gold/60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Keluar</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-gold/60 hover:text-text focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kelola Galeri</span>
              </button>
            )}
          </div>
        )}
      </div>

      {!isSupabaseConfigured && (
        <p className="mb-5 rounded-lg border border-border bg-surface px-4 py-2.5 text-xs text-muted">
          Mode galeri lokal aktif. Untuk mengaktifkan upload, edit, dan hapus foto
          dengan Supabase, ikuti panduan di <code className="text-gold">supabase/README.md</code>.
        </p>
      )}

      {errorMsg && (
        <p
          role="alert"
          className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-400"
        >
          {errorMsg}
        </p>
      )}

      <GalleryGrid
        photos={photos}
        isLoading={isLoading}
        isAdmin={isSupabaseConfigured && isAdmin}
        deletingId={deletingId}
        onSelect={handleOpenPhoto}
        onEdit={handleEditPhoto}
        onDelete={(photo) => void handleDeletePhoto(photo)}
      />

      <Lightbox
        photos={photos}
        activeIndex={lightbox?.index ?? null}
        returnFocusTo={lightbox?.trigger ?? null}
        onChangeIndex={(index) =>
          setLightbox((prev) => (prev ? { ...prev, index } : null))
        }
        onClose={() => setLightbox(null)}
      />

      {isLoginOpen && (
        <AdminLoginModal
          onClose={() => setIsLoginOpen(false)}
          onLogin={signIn}
        />
      )}

      {isUploadOpen && (
        <PhotoUploadModal
          editingPhoto={editingPhoto}
          onClose={() => setIsUploadOpen(false)}
          onSubmit={handleSubmitPhoto}
        />
      )}
    </Container>
  );
}
