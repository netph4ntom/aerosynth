import clsx from 'clsx';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}

export function Card({ children, interactive = false, className }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-xl border border-border bg-surface',
        interactive &&
          'transition duration-200 hover:-translate-y-0.5 hover:border-gold/60',
        className,
      )}
    >
      {children}
    </div>
  );
}

