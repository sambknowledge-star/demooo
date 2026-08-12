import { CURRENCY } from '@/data/products';

export function formatPrice(amount: number): string {
  return `${CURRENCY} ${Math.round(amount).toLocaleString('en-PK')}`;
}
