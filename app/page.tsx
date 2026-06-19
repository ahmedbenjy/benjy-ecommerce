'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Featured from '@/components/Featured';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import { Product } from '@/lib/types';

export default function Home() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (product: Product) => {
    setCartCount((count) => count + 1);
  };

  return (
    <main className="w-full">
      <Navigation cartCount={cartCount} />
      <Hero />
      <Featured />
      <ProductGrid onAddToCart={handleAddToCart} />
      <Footer />
    </main>
  );
}
