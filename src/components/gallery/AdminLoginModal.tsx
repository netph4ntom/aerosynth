import { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';

interface AdminLoginModalProps {
  subtitle?: string;
  onClose: () => void;
  onLogin: (email: string, password: string) => Promise<void>;
}

export function AdminLoginModal({
  subtitle = 'Masuk untuk mengelola galeri dan data anggota',
  onClose,
  onLogin,
}: AdminLoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await onLogin(email, password);
      onClose();
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Gagal masuk sebagai admin.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen
      title="Login Admin"
      subtitle={subtitle}
      ariaLabel="Login Admin"
      icon={<Lock className="h-4 w-4" aria-hidden="true" />}
      disableClose={isSubmitting}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-1.5 block text-xs font-medium text-text"
          >
            Email Admin
          </label>
          <input
            ref={emailInputRef}
            id="admin-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@aerosynth.id"
            className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="mb-1.5 block text-xs font-medium text-text"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold focus:outline-none"
          />
        </div>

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
            disabled={isSubmitting}
            className="cursor-pointer rounded-lg bg-gold px-4 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            {isSubmitting ? 'Memproses...' : 'Masuk'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
