import { useEffect, useState } from 'react';
import { Lock, LogOut, UserPlus } from 'lucide-react';
import { AdminLoginModal } from '@/components/gallery/AdminLoginModal';
import { MemberFormModal } from '@/components/members/MemberFormModal';
import { MemberGrid } from '@/components/members/MemberGrid';
import { MemberProfileModal } from '@/components/members/MemberProfileModal';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { MEMBERS } from '@/data/members';
import { useAuth } from '@/hooks/useAuth';
import { isSupabaseConfigured } from '@/lib/supabase';
import {
  createMember,
  deleteMember,
  fetchMembers,
  updateMember,
  type MemberInput,
} from '@/services/memberService';
import type { Member } from '@/types';

interface ProfileModalState {
  member: Member;
  trigger: HTMLElement | null;
}

function sortByName(list: Member[]): Member[] {
  return [...list].sort((a, b) =>
    a.name.localeCompare(b.name, 'id', { sensitivity: 'base' }),
  );
}

export default function MembersPage() {
  const { isAdmin, signIn, signOut } = useAuth();
  const [members, setMembers] = useState<Member[]>(
    isSupabaseConfigured ? [] : MEMBERS,
  );
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [errorMsg, setErrorMsg] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [profileModal, setProfileModal] = useState<ProfileModalState | null>(
    null,
  );

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let isMounted = true;

    fetchMembers()
      .then((data) => {
        if (!isMounted) return;
        setMembers(data);
        setErrorMsg('');
      })
      .catch((error) => {
        if (!isMounted) return;
        setErrorMsg(
          error instanceof Error ? error.message : 'Gagal memuat data anggota.',
        );
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenCreate = () => {
    setEditingMember(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (member: Member) => {
    setEditingMember(member);
    setIsFormOpen(true);
  };

  const handleSubmitMember = async (input: MemberInput) => {
    setErrorMsg('');
    if (editingMember) {
      const updated = await updateMember(editingMember, input);
      setMembers((prev) =>
        sortByName(prev.map((item) => (item.id === updated.id ? updated : item))),
      );
      return;
    }
    const created = await createMember(input);
    setMembers((prev) => sortByName([...prev, created]));
  };

  const handleDeleteMember = async (member: Member) => {
    if (!window.confirm(`Hapus ${member.name} dari daftar anggota?`)) return;
    setErrorMsg('');
    setDeletingId(member.id);
    try {
      await deleteMember(member);
      setMembers((prev) => prev.filter((item) => item.id !== member.id));
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Gagal menghapus anggota.',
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
          title="Anggota Kelas"
          subtitle={`${members.length} Mahasiswa • Teknologi Rekayasa Komputer`}
          className="mb-0"
        />

        {isSupabaseConfigured && (
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={handleOpenCreate}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gold px-3.5 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tambah Anggota</span>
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
                <span>Kelola Anggota</span>
              </button>
            )}
          </div>
        )}
      </div>

      {!isSupabaseConfigured && (
        <p className="mb-5 rounded-lg border border-border bg-surface px-4 py-2.5 text-xs text-muted">
          Mode data anggota lokal aktif. Untuk mengaktifkan tambah, edit, dan
          hapus anggota dengan Supabase, ikuti panduan di{' '}
          <code className="text-gold">supabase/README.md</code>.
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

      <MemberGrid
        members={members}
        isLoading={isLoading}
        isAdmin={isSupabaseConfigured && isAdmin}
        deletingId={deletingId}
        onSelect={(member, triggerEl) =>
          setProfileModal({ member, trigger: triggerEl })
        }
        onEdit={handleOpenEdit}
        onDelete={(member) => void handleDeleteMember(member)}
      />

      {profileModal && (
        <MemberProfileModal
          member={profileModal.member}
          returnFocusTo={profileModal.trigger}
          onClose={() => setProfileModal(null)}
        />
      )}

      {isLoginOpen && (
        <AdminLoginModal
          onClose={() => setIsLoginOpen(false)}
          onLogin={signIn}
        />
      )}

      {isFormOpen && (
        <MemberFormModal
          editingMember={editingMember}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmitMember}
        />
      )}
    </Container>
  );
}
