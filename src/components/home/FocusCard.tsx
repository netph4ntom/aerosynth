import clsx from 'clsx';
import { AppWindow, Bot, Cpu, Globe } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { FocusIconKey, FocusItem } from '@/types';

const FOCUS_ICONS: Record<FocusIconKey, LucideIcon> = {
  cpu: Cpu,
  globe: Globe,
  software: AppWindow,
  bot: Bot,
};

interface FocusCardProps {
  item: FocusItem;
  className?: string;
}

export function FocusCard({ item, className }: FocusCardProps) {
  const Icon = FOCUS_ICONS[item.icon];

  return (
    <Card interactive className={clsx('p-5', className)}>
      <div className="mb-3 text-gold" aria-hidden="true">
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </div>
      <p className="text-sm leading-snug font-medium text-text">{item.label}</p>
    </Card>
  );
}
