import clsx from 'clsx';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  as: Heading = 'h2',
  className,
}: SectionTitleProps) {
  return (
    <div className={clsx('mb-6', className)}>
      <Heading className="font-display text-xl font-bold tracking-wide text-text uppercase sm:text-2xl">
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{subtitle}</p>
      )}
    </div>
  );
}
