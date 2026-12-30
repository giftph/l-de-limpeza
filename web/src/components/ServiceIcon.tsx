import {
  Factory,
  HardHat,
  KeyRound,
  Sparkles,
  Truck,
  Warehouse,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  '00000000-0000-4000-8000-000000000001': Truck,
  '00000000-0000-4000-8000-000000000002': HardHat,
  '00000000-0000-4000-8000-000000000007': Factory,
  '00000000-0000-4000-8000-000000000008': KeyRound,
  '00000000-0000-4000-8000-000000000009': Warehouse,
};

export function ServiceIcon({ serviceId, className }: { serviceId: string; className?: string }) {
  const Icon = icons[serviceId] ?? Sparkles;
  return <Icon aria-hidden="true" className={className} />;
}
