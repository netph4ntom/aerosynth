import { useCallback, useState } from 'react';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';
import { MobileNavMenu, type NavItem } from './MobileNavMenu';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS: readonly NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/anggota', label: 'Anggota' },
  { to: '/galeri', label: 'Galeri' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [menuTrigger, setMenuTrigger] = useState<HTMLButtonElement | null>(null);

  const handleToggleMenu = (triggerEl: HTMLButtonElement) => {
    setMenuTrigger(triggerEl);
    setIsOpen((prev) => !prev);
  };

  const handleCloseMenu = useCallback(() => setIsOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={handleCloseMenu}
          className="flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          <BrandLogo className="h-8 w-8 drop-shadow-[0_0_10px_rgba(255,194,26,0.45)]" />
          <span className="font-display text-base font-bold tracking-wider text-text uppercase sm:text-lg">
            Aerosynth
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="Utama" className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'relative py-1 text-sm font-medium transition-colors',
                    'focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none',
                    isActive
                      ? 'text-gold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-gold'
                      : 'text-muted hover:text-text',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={(event) => handleToggleMenu(event.currentTarget)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-text transition-colors hover:border-gold/60 hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <MobileNavMenu
        isOpen={isOpen}
        items={NAV_LINKS}
        onClose={handleCloseMenu}
        returnFocusTo={menuTrigger}
      />
    </header>
  );
}
