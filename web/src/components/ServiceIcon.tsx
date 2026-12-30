import {
  Briefcase,
  CalendarCheck,
  HardHat,
  House,
  PartyPopper,
  Sparkles,
  Truck,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  '00000000-0000-4000-8000-000000000001': Truck,
  '00000000-0000-4000-8000-000000000002': HardHat,
  '00000000-0000-4000-8000-000000000003': House,
  '00000000-0000-4000-8000-000000000004': CalendarCheck,
  '00000000-0000-4000-8000-000000000005': PartyPopper,
  '00000000-0000-4000-8000-000000000006': Briefcase,
};

export function ServiceIcon({ serviceId, className }: { serviceId: string; className?: string }) {
  const Icon = icons[serviceId] ?? Sparkles;
  return <Icon aria-hidden="true" className={className} />;
}
