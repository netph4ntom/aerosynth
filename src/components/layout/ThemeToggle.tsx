import clsx from 'clsx';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Ubah tema"
      onClick={toggle}
      className={clsx(
        'relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full',
        'border border-border bg-surface-2 p-0.5 transition-colors',
        'hover:border-gold/60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          'flex h-4.5 w-4.5 items-center justify-center rounded-full',
          'bg-surface text-gold shadow-xs transition-transform duration-200',
          isDark ? 'translate-x-5' : 'translate-x-0',
        )}
      >
        {isDark ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
      </span>
    </button>
  );
}

