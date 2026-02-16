'use client';

import React, { useRef } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import gsap from 'gsap';

interface ProductCardProps {
  id: number;
  name: string;
  price: string;
  color: string;
  emoji: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, price, color, emoji }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const onMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -10,
      duration: 0.3,
      ease: 'power2.out',
    });
    gsap.to(bgRef.current, {
      backgroundColor: '#E6E6DA', // Slightly warmer cream
      duration: 0.3,
    });
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.3,
      ease: 'power2.in',
    });
    gsap.to(bgRef.current, {
      backgroundColor: '#FDFDFB', // Back to cream-light
      duration: 0.3,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative flex flex-col p-4 bg-cream-light rounded-3xl shadow-sm border border-olive/10 group transition-all duration-300 hover:shadow-xl"
    >
      <div
        ref={bgRef}
        className="relative aspect-square rounded-2xl bg-cream-light flex items-center justify-center overflow-hidden mb-4 border border-olive/5"
      >
        <span className="text-8xl transform group-hover:scale-110 transition-transform duration-500">
          {emoji}
        </span>
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-olive hover:text-accent-orange transition-colors shadow-sm">
          <Heart size={20} />
        </button>
      </div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-xl font-fredoka text-moss mb-1">{name}</h3>
        <p className="text-olive/70 text-sm mb-4 italic">Handstitched with love</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-2xl font-fredoka text-olive font-bold">{price}</span>
          <button className="flex items-center gap-2 px-4 py-2 bg-sage hover:bg-olive text-white rounded-full transition-all duration-300 transform active:scale-95 shadow-md">
            <ShoppingCart size={18} />
            <span className="text-sm font-semibold">Adopt</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
