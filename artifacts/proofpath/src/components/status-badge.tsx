import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    active: {
      label: 'Active',
      icon: CheckCircle2,
      className: 'bg-secondary/10 text-secondary border-secondary/20',
    },
    revoked: {
      label: 'Revoked',
      icon: XCircle,
      className: 'bg-destructive/10 text-destructive border-destructive/20',
    },
    expired: {
      label: 'Expired',
      icon: Clock,
      className: 'bg-muted-foreground/10 text-muted-foreground border-muted-foreground/20',
    },
    pending: {
      label: 'Pending',
      icon: AlertCircle,
      className: 'bg-primary/10 text-primary border-primary/20',
    },
  };

  const config = statusConfig[status.toLowerCase() as keyof typeof statusConfig] || statusConfig.active;
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium',
        config.className,
        className
      )}
      data-testid={`badge-status-${status.toLowerCase()}`}
    >
      <Icon className="h-3 w-3" />
      <span>{config.label}</span>
    </div>
  );
}
