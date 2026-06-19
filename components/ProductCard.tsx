'use client';

import Image from 'next/image';
import { Product } from '@/lib/types';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div
        className="relative overflow-hidden bg-benjy-gray rounded-lg h-64 md:h-72 mb-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Add to Cart Button on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <button
              onClick={() => onAddToCart(product)}
              className="px-6 py-3 bg-benjy-accent text-white rounded-full font-bold hover:opacity-90 transition-opacity"
            >
              ADD TO CART
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-sm text-gray-500 uppercase tracking-widest">{product.category}</p>
        <h3 className="text-lg font-semibold group-hover:text-benjy-accent transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-benjy-accent">★★★★★</span>
          <span className="text-gray-600">({product.reviews})</span>
        </div>

        {/* Price */}
        <p className="text-xl font-bold pt-2">${product.price.toFixed(2)}</p>

        {/* Color swatches */}
        <div className="flex gap-2 pt-2">
          {product.colors.map((color) => (
            <div
              key={color}
              className="w-4 h-4 rounded-full border-2 border-gray-300"
              style={{
                backgroundColor: color.toLowerCase() === 'white' ? '#ffffff' : 
                                color.toLowerCase() === 'black' ? '#000000' :
                                color.toLowerCase() === 'navy' ? '#001f3f' :
                                color.toLowerCase() === 'gray' ? '#808080' :
                                color.toLowerCase() === 'red' ? '#ff0000' :
                                color.toLowerCase() === 'blue' ? '#0000ff' :
                                color.toLowerCase() === 'charcoal' ? '#36454f' :
                                '#cccccc'
              }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
