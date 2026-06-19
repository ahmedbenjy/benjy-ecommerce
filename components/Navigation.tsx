'use client';

import Link from 'next/link';
import { useState } from 'react';

interface NavigationProps {
  cartCount: number;
}

export default function Navigation({ cartCount }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            <span className="text-benjy-black">BENJY</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#shop" className="hover:text-benjy-accent transition-colors font-medium">
              Shop
            </Link>
            <Link href="/#new" className="hover:text-benjy-accent transition-colors font-medium">
              New
            </Link>
            <Link href="/#sale" className="text-benjy-accent font-bold">
              Sale
            </Link>
            <Link href="/#about" className="hover:text-benjy-accent transition-colors font-medium">
              About
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            <button className="hidden sm:block hover:opacity-60 transition-opacity">
              🔍
            </button>
            <button className="hidden sm:block hover:opacity-60 transition-opacity">
              👤
            </button>
            <button className="relative hover:opacity-60 transition-opacity">
              🛒
              <span className="absolute -top-2 -right-2 bg-benjy-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-2xl"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            <Link href="/#shop" className="block py-2 hover:text-benjy-accent transition-colors">
              Shop
            </Link>
            <Link href="/#new" className="block py-2 hover:text-benjy-accent transition-colors">
              New
            </Link>
            <Link href="/#sale" className="block py-2 text-benjy-accent font-bold">
              Sale
            </Link>
            <Link href="/#about" className="block py-2 hover:text-benjy-accent transition-colors">
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
