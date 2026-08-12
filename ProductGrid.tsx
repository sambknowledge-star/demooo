import { useMemo, useState } from 'react';
import { PRODUCTS, CATEGORIES, type Category, type Product } from '@/data/products';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { FolderOpen } from 'lucide-react';

type Props = {
  searchQuery: string;
};

export function ProductGrid({ searchQuery }: Props) {
  const [activeCategory, setActiveCategory] = useState<Category>('All Cases');
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (activeCategory !== 'All Cases') {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeCategory, searchQuery]);

  return (
    <section id="collection" className="relative py-16 md:py-24 bg-noir-900">
      <div className="absolute inset-0 bg-grid-faint bg-grid-sm opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FolderOpen className="w-4 h-4 text-brass-400" />
              <span className="evidence-label text-noir-200">Section 01 \u2014 The Collection</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-parchment-100 leading-tight">
              The Case Files
            </h2>
            <p className="mt-3 text-parchment-300/60 max-w-lg text-sm md:text-base">
              Each print is an open file. Browse the evidence, read the notes, and take home a
              mystery that stays unsolved.
            </p>
          </div>
          <div className="evidence-label text-noir-200">
            {filtered.length} {filtered.length === 1 ? 'file' : 'files'} on record
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-noir-700">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-all border ${
                activeCategory === cat
                  ? 'bg-leather-700 text-parchment-100 border-leather-600'
                  : 'bg-noir-800 text-parchment-300/60 border-noir-600 hover:border-leather-600 hover:text-parchment-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="case-stamp inline-block text-sm mb-4" style={{ transform: 'rotate(-8deg)' }}>
              FILE NOT FOUND
            </div>
            <p className="text-parchment-300/50 font-mono text-sm">
              No case files match your search. The records may have been redacted.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelected(product)}
                index={i}
              />
            ))}
          </div>
        )}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
