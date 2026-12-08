import { Users } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import type { Member } from '@/types';
import { MemberCard } from './MemberCard';

const SKELETON_IDS = [
  'm-sk-1',
  'm-sk-2',
  'm-sk-3',
  'm-sk-4',
  'm-sk-5',
  'm-sk-6',
  'm-sk-7',
  'm-sk-8',
] as const;

interface MemberGridProps {
  members: Member[];
  isLoading: boolean;
  isAdmin: boolean;
  deletingId: string | null;
  onSelect: (member: Member, triggerEl: HTMLButtonElement) => void;
  onEdit: (member: Member) => void;
  onDelete: (member: Member) => void;
}

export function MemberGrid({
  members,
  isLoading,
  isAdmin,
  deletingId,
  onSelect,
  onEdit,
  onDelete,
}: MemberGridProps) {
  if (isLoading) {
    return (
      <div
        aria-label="Memuat daftar anggota"
        className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
      >
        {SKELETON_IDS.map((id) => (
          <Card key={id} className="overflow-hidden p-2">
            <div className="aspect-[4/5] w-full animate-pulse rounded-lg bg-surface-2" />
            <div className="mx-auto mt-3 mb-1 h-4 w-24 animate-pulse rounded bg-surface-2" />
          </Card>
        ))}
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <Card className="px-6 py-12 text-center">
        <Users
          aria-hidden="true"
          className="mx-auto mb-3 h-8 w-8 text-muted"
        />
        <p className="text-sm font-medium text-text">
          Belum ada data anggota kelas.
        </p>
        {isAdmin && (
          <p className="mt-1 text-xs text-muted">
            Klik tombol Tambah Anggota di atas untuk menambahkan anggota pertama.
          </p>
        )}
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {members.map((member, index) => (
        <Reveal key={member.id} delayMs={(index % 4) * 60}>
          <MemberCard
            member={member}
            isAdmin={isAdmin}
            isDeleting={deletingId === member.id}
            onSelect={(triggerEl) => onSelect(member, triggerEl)}
            onEdit={() => onEdit(member)}
            onDelete={() => onDelete(member)}
          />
        </Reveal>
      ))}
    </div>
  );
}
