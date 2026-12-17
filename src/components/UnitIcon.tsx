import { Building2, Globe, HeartPulse, ThermometerSun, Users } from 'lucide-react';
import { UnitId } from '../types/study';

interface UnitIconProps {
  unit: UnitId;
  className?: string;
}

export function UnitIcon({ unit, className = 'w-5 h-5' }: UnitIconProps) {
  switch (unit) {
    case 1:
      return <HeartPulse className={className} aria-hidden="true" />;
    case 2:
      return <Users className={className} aria-hidden="true" />;
    case 3:
      return <Building2 className={className} aria-hidden="true" />;
    case 4:
      return <Globe className={className} aria-hidden="true" />;
    case 5:
      return <ThermometerSun className={className} aria-hidden="true" />;
  }
}

export function getUnitAccentClasses(unit: UnitId): {
  iconBg: string;
  iconText: string;
  barBg: string;
  softBg: string;
  border: string;
} {
  switch (unit) {
    case 1:
      return {
        iconBg: 'bg-sky-50',
        iconText: 'text-sky-700',
        barBg: 'bg-sky-500',
        softBg: 'bg-sky-50/60',
        border: 'border-sky-200',
      };
    case 2:
      return {
        iconBg: 'bg-violet-50',
        iconText: 'text-violet-700',
        barBg: 'bg-violet-500',
        softBg: 'bg-violet-50/60',
        border: 'border-violet-200',
      };
    case 3:
      return {
        iconBg: 'bg-blue-50',
        iconText: 'text-blue-700',
        barBg: 'bg-blue-500',
        softBg: 'bg-blue-50/60',
        border: 'border-blue-200',
      };
    case 4:
      return {
        iconBg: 'bg-indigo-50',
        iconText: 'text-indigo-700',
        barBg: 'bg-indigo-500',
        softBg: 'bg-indigo-50/60',
        border: 'border-indigo-200',
      };
    case 5:
      return {
        iconBg: 'bg-purple-50',
        iconText: 'text-purple-700',
        barBg: 'bg-purple-500',
        softBg: 'bg-purple-50/60',
        border: 'border-purple-200',
      };
  }
}
