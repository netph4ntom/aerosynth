import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { Home, Images, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';

export interface NavItem {
  to: string;
  label: string;
}

const NAV_ICONS: Record<string, LucideIcon> = {
  '/': Home,
  '/anggota': Users,
  '/galeri': Images,
};

interface MobileNavMenuProps {
  isOpen: boolean;
  items: readonly NavItem[];
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
}

export function MobileNavMenu({
  isOpen,
  items,
  onClose,
  returnFocusTo,
}: MobileNavMenuProps) {
  const navRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      const firstLink = navRef.current?.querySelector<HTMLElement>('a');
      firstLink?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      returnFocusTo?.focus();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, returnFocusTo]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi mobile"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[1px] md:hidden"
    >
      <nav
        ref={navRef}
        aria-label="Navigasi mobile"
        className="fixed top-18 right-4 w-56 origin-top-right rounded-2xl border border-border bg-surface/95 p-2 shadow-2xl backdrop-blur-md motion-safe:animate-bubble-in"
      >
        <div className="flex flex-col gap-1">
          {items.map((item) => {
            const Icon = NAV_ICONS[item.to] ?? Home;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  clsx(
                    'flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors',
                    'focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
                    isActive
                      ? 'border-gold/35 bg-gold-soft font-semibold text-gold'
                      : 'border-transparent text-text hover:bg-surface-2',
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>,
    document.body,
  );
}

