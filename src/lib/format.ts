import type { Pharmacy } from '../types';

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters}m`;
  return `${(meters / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })}km`;
}

export function formatPrice(value: number, currency = 'FCFA'): string {
  return `${value.toLocaleString('fr-FR')} ${currency}`;
}

export function statusColor(status: Pharmacy['status']): {
  label: string;
  className: string;
  dotClassName: string;
} {
  switch (status) {
    case 'on_duty':
      return {
        label: 'EN GARDE',
        className: 'bg-primary-container text-on-primary-container',
        dotClassName: 'bg-primary',
      };
    case 'open':
      return {
        label: 'OUVERT',
        className: 'bg-primary/10 text-primary',
        dotClassName: 'bg-primary',
      };
    case 'closing_soon':
      return {
        label: 'FERME BIENTÔT',
        className: 'bg-secondary-fixed text-on-secondary-fixed-variant',
        dotClassName: 'bg-secondary',
      };
    case 'closed':
    default:
      return {
        label: 'FERMÉ',
        className: 'bg-surface-container-highest text-on-surface-variant',
        dotClassName: 'bg-outline',
      };
  }
}
