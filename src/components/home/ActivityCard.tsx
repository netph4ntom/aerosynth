import clsx from 'clsx';
import { CalendarDays, FlaskConical, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import type { ActivityIconKey, ActivityItem } from '@/types';

const ACTIVITY_ICONS: Record<ActivityIconKey, LucideIcon> = {
  flask: FlaskConical,
  calendar: CalendarDays,
  users: Users,
};

interface ActivityCardProps {
  item: ActivityItem;
  className?: string;
}

export function ActivityCard({ item, className }: ActivityCardProps) {
  const Icon = ACTIVITY_ICONS[item.icon];

  return (
    <Card
      interactive
      className={clsx('flex items-start gap-3.5 p-4 sm:p-5', className)}
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-soft text-gold"
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <div className="min-w-0">
        <h3 className="font-sans text-sm font-semibold text-text">
          {item.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {item.description}
        </p>
      </div>
    </Card>
  );
}
