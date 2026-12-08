import clsx from 'clsx';
import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section';
}

export function Container({
  children,
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component className={clsx('mx-auto w-full max-w-6xl px-4 sm:px-6', className)}>
      {children}
    </Component>
  );
}

