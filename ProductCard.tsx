import { Plus } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import { StatusStamp } from './Stamp';

type Props = {
  product: Product;
  onClick: () => void;
  index: number;
};

export function ProductCard({ product, onClick, index }: Props) {
  const { addItem } = useCart();

  return (
    <article
      className="group relative noir-card hover:border-leather-500 transition-all duration-300 cursor-pointer animate-fadeUp overflow-hidden"
      style={{ animationDelay: `${Math.min(index * 0.06, 0.5)}s` }}
      onClick={onClick}
    >
      {/* Image area */}
      <div className="relative overflow-hidden aspect-[3/4] bg-noir-800">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[0.35] group-hover:grayscale-0 contrast-[1.1] sepia-[0.1]"
        />
        {/* Case number overlay */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-noir-950/80 to-transparent px-3 py-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-parchment-300/90">
            {product.caseNumber}
          </span>
        </div>
        {/* Status stamp */}
        <div className="absolute top-3 right-3">
          <StatusStamp status={product.status} />
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-noir-950/0 group-hover:bg-noir-950/20 transition-colors duration-300" />
      </div>

      {/* Info area */}
      <div className="p-4 border-t border-noir-600">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-base text-parchment-100 leading-tight">{product.title}</h3>
          <span className="font-mono text-sm text-brass-400 whitespace-nowrap">{formatPrice(product.price)}</span>
        </div>
        <p className="text-xs text-parchment-300/60 italic leading-snug mb-3 line-clamp-1">
          {product.subtitle}
        </p>

        <div className="flex items-center justify-between">
          <span className="evidence-label text-noir-200">{product.category}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addItem(product);
            }}
            className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-parchment-300/70 hover:text-evidence-400 transition-colors"
          >
            <Plus className="w-3 h-3" />
            Add to File
          </button>
        </div>
      </div>

      {/* Corner evidence marker */}
      <div className="absolute top-0 left-0 w-0 h-0 border-t-[12px] border-l-[12px] border-t-evidence-500/0 border-l-evidence-500/0 group-hover:border-t-evidence-500/50 group-hover:border-l-evidence-500/50 transition-colors duration-300" />
    </article>
  );
}
