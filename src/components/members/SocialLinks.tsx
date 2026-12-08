import type { MemberSocials } from '@/types';

interface SocialLinksProps {
  memberName: string;
  socials?: MemberSocials;
}

interface SocialConfig {
  key: keyof MemberSocials;
  label: string;
  path: string;
}

const SOCIAL_CONFIGS: readonly SocialConfig[] = [
  {
    key: 'instagram',
    label: 'Instagram',
    path: 'M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    path: 'M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h3.96V21H3V9.75Zm6.75 0h3.8v1.54h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.05c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.31-1.94 2.66V21H9.75V9.75Z',
  },
  {
    key: 'github',
    label: 'GitHub',
    path: 'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z',
  },
];

export function SocialLinks({ memberName, socials }: SocialLinksProps) {
  const activeLinks = SOCIAL_CONFIGS.filter((item) => Boolean(socials?.[item.key]));
  if (activeLinks.length === 0) return null;

  return (
    <div className="mt-4 border-t border-border pt-3 md:mt-6 md:pt-4">
      <p className="mb-2 text-[11px] font-medium text-muted md:mb-2.5 md:text-xs">
        Sosial Media
      </p>
      <div className="flex flex-wrap items-center gap-2 md:gap-2.5">
        {activeLinks.map((item) => (
          <a
            key={item.key}
            href={socials?.[item.key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.label} ${memberName}`}
            title={item.label}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface-2 text-text transition-colors hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:h-10 md:w-10"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5 fill-current"
            >
              <path d={item.path} />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}

