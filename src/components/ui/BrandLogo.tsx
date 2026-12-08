import clsx from 'clsx';

interface BrandLogoProps {
  alt?: string;
  className?: string;
}

export function BrandLogo({ alt = '', className }: BrandLogoProps) {
  return (
    <img
      src="/images/logo/logo.png"
      alt={alt}
      width={945}
      height={1063}
      decoding="async"
      className={clsx('shrink-0 object-contain select-none', className)}
    />
  );
}
