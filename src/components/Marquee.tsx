'use client';

import React from 'react';

const Marquee = () => {
  const items = [
    "Softest Hugs",
    "Ribbit Ribbit",
    "Eco Friendly Stuffing",
    "Handstitched with Love",
    "Pond Certified",
    "100% Hoppy Guarantee"
  ];

  return (
    <div className="relative flex overflow-x-hidden bg-olive py-4 md:py-6 border-y-4 border-sage/30">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...items, ...items].map((item, index) => (
          <span key={index} className="mx-8 text-cream font-fredoka text-xl md:text-2xl flex items-center gap-4">
            {item}
            <span className="text-sage opacity-50">•</span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
