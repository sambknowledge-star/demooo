import { useEffect } from 'react';
import { X, Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import { FREE_SHIPPING_THRESHOLD } from '@/data/products';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, shipping, total, count, openCheckout } =
    useCart();

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-noir-950/70 backdrop-blur-sm" onClick={closeCart} />

      {/* Drawer */}
      <aside className="relative w-full max-w-md bg-noir-800 h-full shadow-2xl shadow-black/60 flex flex-col animate-slideIn border-l border-leather-700">
        {/* Header */}
        <div className="bg-leather-800 text-parchment-100 px-5 py-4 flex items-center justify-between border-b border-leather-700">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-brass-400" />
            <span className="font-display text-base">Case File Cart</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-parchment-300/60 ml-1">
              ({count})
            </span>
          </div>
          <button
            onClick={closeCart}
            className="text-parchment-300/70 hover:text-parchment-100 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <div className="case-stamp inline-block text-sm mb-4" style={{ transform: 'rotate(-8deg)' }}>
                NO EVIDENCE LOGGED
              </div>
              <p className="text-parchment-300/50 font-mono text-xs leading-relaxed max-w-xs mx-auto">
                Your case file is empty. Return to the collection and add prints to begin your
                investigation.
              </p>
              <button
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 border border-leather-600 text-parchment-200 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] hover:bg-noir-700 transition-colors"
              >
                Browse Case Files
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex gap-3 noir-card p-3 border border-noir-600"
                >
                  {/* Image */}
                  <div className="w-20 h-24 shrink-0 bg-noir-900 overflow-hidden">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-full h-full object-cover grayscale-[0.4] sepia-[0.1]"
                    />
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm text-parchment-100 leading-tight">
                          {item.product.title}
                        </h4>
                        <p className="evidence-label mt-0.5 text-noir-200">{item.product.caseNumber}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-noir-300 hover:text-evidence-400 transition-colors shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity */}
                      <div className="flex items-center border border-noir-600">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-parchment-300/70 hover:bg-noir-600 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs text-parchment-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-parchment-300/70 hover:bg-noir-600 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm text-brass-400">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / checkout */}
        {items.length > 0 && (
          <div className="border-t border-leather-700 bg-noir-900 px-5 py-4 space-y-3">
            {/* Free shipping progress */}
            {remaining > 0 ? (
              <div className="text-[10px] text-brass-400 uppercase tracking-wider font-mono mb-1">
                Add {formatPrice(remaining)} more for free shipping
              </div>
            ) : (
              <div className="text-[10px] text-evidence-400 uppercase tracking-wider font-mono mb-1">
                Free shipping unlocked
              </div>
            )}
            <div className="h-1 bg-noir-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-brass-500 transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
              />
            </div>

            <div className="space-y-1.5 font-mono text-sm">
              <div className="flex justify-between text-parchment-300/70">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-parchment-300/70">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-parchment-100 font-display text-base pt-2 border-t border-noir-700">
                <span>Total</span>
                <span className="text-brass-400">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              onClick={openCheckout}
              className="w-full bg-leather-700 text-parchment-100 py-3.5 font-mono text-xs uppercase tracking-[0.15em] hover:bg-leather-600 transition-colors flex items-center justify-center gap-2 border border-brass-500/30 group"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-center evidence-label text-[9px] text-noir-200">
              Secure checkout \u2014 files sealed upon dispatch
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
