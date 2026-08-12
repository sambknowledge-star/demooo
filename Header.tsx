import { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X, FileText } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const NAV_LINKS = [
  { label: 'Case Files', href: '#collection' },
  { label: 'The Evidence', href: '#concept' },
  { label: 'Field Notes', href: '#field-notes' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onSearch }: { onSearch: (q: string) => void }) {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
    setSearchOpen(false);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-noir-900/95 backdrop-blur-md border-b border-leather-800/60 shadow-lg shadow-black/40'
          : 'bg-noir-900/70 backdrop-blur-sm border-b border-noir-700/50'
      }`}
    >
      {/* Top evidence bar */}
      <div className="bg-noir-950 text-parchment-300/70 text-[10px] font-mono tracking-[0.2em] uppercase border-b border-noir-800">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <FileText className="w-3 h-3" />
            Confidential — Internal Use Only
          </span>
          <span className="hidden sm:inline">Ref: CCP-2026 / Free shipping on orders over PKR 12,000</span>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 md:w-10 md:h-10 rounded-full bg-leather-700 flex items-center justify-center transition-all group-hover:rotate-12 group-hover:bg-leather-600 border border-brass-500/30">
              <Search className="w-4 h-4 md:w-5 md:h-5 text-parchment-200" />
              <div className="absolute inset-0 rounded-full border border-brass-500/20" />
            </div>
            <div className="leading-none">
              <div className="font-display text-base md:text-lg text-parchment-100 tracking-wide glow-text">
                Cold Case Prints
              </div>
              <div className="evidence-label text-[8px] mt-0.5 text-noir-200">Est. Evidence Archive</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.15em] text-parchment-300/70 hover:text-brass-400 transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-brass-400 transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 md:gap-3">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="w-9 h-9 flex items-center justify-center text-parchment-300/70 hover:text-brass-400 hover:bg-noir-700 rounded-full transition-colors"
              aria-label="Search case files"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={openCart}
              className="relative w-9 h-9 flex items-center justify-center text-parchment-300/70 hover:text-brass-400 hover:bg-noir-700 rounded-full transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-evidence-600 text-parchment-50 text-[10px] font-bold rounded-full flex items-center justify-center animate-fadeIn">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((m) => !m)}
              className="md:hidden w-9 h-9 flex items-center justify-center text-parchment-300/70 hover:bg-noir-700 rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <form onSubmit={submitSearch} className="pb-3 animate-fadeIn">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-noir-300" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case files\u2026"
                className="w-full bg-noir-800 border border-noir-600 pl-10 pr-4 py-2.5 text-sm font-mono text-parchment-200 placeholder:text-noir-300 focus:outline-none focus:border-brass-500 rounded-sm"
              />
            </div>
          </form>
        )}

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-1 animate-fadeIn">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono text-sm uppercase tracking-[0.15em] text-parchment-300/70 hover:text-brass-400 py-2 px-2 hover:bg-noir-700 rounded-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
