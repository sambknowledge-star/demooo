import { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductGrid } from '@/components/ProductGrid';
import { Concept } from '@/components/Concept';
import { FieldNotes } from '@/components/FieldNotes';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { Checkout } from '@/components/Checkout';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <CartProvider>
      <div className="min-h-screen bg-noir-900">
        <Header onSearch={setSearchQuery} />
        <main>
          <Hero />
          <ProductGrid searchQuery={searchQuery} />
          <Concept />
          <FieldNotes />
        </main>
        <Footer />
        <CartDrawer />
        <Checkout />
      </div>
    </CartProvider>
  );
}
