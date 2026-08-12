import { useEffect } from 'react';
import { X, ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import { StatusStamp, Stamp } from './Stamp';

type Props = {
  product: Product;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: Props) {
  const { addItem } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-noir-950/80 backdrop-blur-md" />

      {/* Modal */}
      <div
        className="relative bg-noir-800 max-w-4xl w-full max-h-[90vh] overflow-y-auto scrollbar-thin border border-leather-700 shadow-2xl shadow-black/60 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center bg-noir-900/90 border border-noir-600 text-parchment-300/70 hover:text-evidence-400 hover:border-evidence-500 transition-colors rounded-full"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image side */}
          <div className="relative bg-noir-900 aspect-[3/4] md:aspect-auto md:min-h-[500px]">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover grayscale-[0.3] contrast-[1.1] sepia-[0.1]"
            />
            <div className="absolute top-0 left-0 bg-noir-950/80 text-parchment-200 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em]">
              {product.caseNumber}
            </div>
            <div className="absolute bottom-3 right-3">
              <Stamp text="Evidence" rotate={-10} />
            </div>
          </div>

          {/* Info side */}
          <div className="p-6 md:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="evidence-label text-noir-200">{product.category}</span>
              <StatusStamp status={product.status} />
            </div>

            <h2 className="font-display text-2xl md:text-3xl text-parchment-100 leading-tight">
              {product.title}
            </h2>
            <p className="mt-1 text-parchment-300/60 italic text-sm">{product.subtitle}</p>

            {/* Investigator's notes on parchment */}
            <div className="mt-5 parchment-card p-4 relative">
              <div className="red-tape absolute -top-2 left-4 w-16 h-4 opacity-70" />
              <div className="evidence-label mb-2 text-leather-600">Investigator\u2019s Notes</div>
              <p className="text-sm text-noir-700 leading-relaxed font-mono">
                {product.description}
              </p>
            </div>

            {/* Details list */}
            <ul className="mt-5 space-y-2">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-parchment-300/70">
                  <Check className="w-3.5 h-3.5 text-brass-400 mt-0.5 shrink-0" />
                  {d}
                </li>
              ))}
            </ul>

            {/* Price + add */}
            <div className="mt-auto pt-6 flex items-center justify-between gap-4">
              <div>
                <div className="font-display text-2xl text-brass-400">{formatPrice(product.price)}</div>
                <div className="evidence-label mt-0.5 text-noir-200">{product.edition}</div>
              </div>
              <button
                onClick={() => {
                  addItem(product);
                  onClose();
                }}
                className="inline-flex items-center gap-2 bg-leather-700 text-parchment-100 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-leather-600 transition-colors border border-brass-500/30 group"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Case File
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
