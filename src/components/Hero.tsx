'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const frogRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.from(headlineRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.4,
      });

      gsap.from(ctaRef.current, {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.6,
      });

      // Floating frog animation
      gsap.to(frogRef.current, {
        y: -30,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Breathing effect
      gsap.to(frogRef.current, {
        scale: 1.05,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-[90vh] flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 lg:px-24 pt-20 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-sage/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-olive/5 rounded-full blur-3xl" />
      
      <div className="z-10 text-center lg:text-left lg:w-1/2">
        <h1 
          ref={headlineRef}
          className="text-6xl md:text-8xl font-fredoka text-olive leading-tight mb-6"
        >
          Find Your <br /> 
          <span className="text-sage italic">Hoppy</span> Place.
        </h1>
        <p 
          ref={subRef}
          className="text-lg md:text-xl text-moss/80 max-w-md mb-8 mx-auto lg:mx-0"
        >
          Discover our collection of handstitched, eco-friendly frog dolls. 
          Perfect for hugs, room decor, and spreading ribbit-ing joy.
        </p>
        <div ref={ctaRef} className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <button className="px-8 py-4 bg-accent-orange text-white rounded-full font-bold text-lg shadow-lg hover:bg-accent-brown transition-all duration-300 flex items-center gap-2 transform hover:scale-105 active:scale-95">
            Adopt a Frog <ArrowRight size={20} />
          </button>
          <button className="px-8 py-4 bg-sage/20 text-olive rounded-full font-bold text-lg hover:bg-sage/30 transition-all duration-300">
            View Collection
          </button>
        </div>
      </div>

      <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
        <div 
          ref={frogRef}
          className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center"
        >
          {/* A soft glowing backglow */}
          <div className="absolute inset-0 bg-sage/20 rounded-full blur-2xl animate-pulse" />
          
          {/* Main "Hero" Frog representation */}
          <div className="relative z-10 text-[180px] md:text-[250px] drop-shadow-2xl filter drop-shadow(0 20px 50px rgba(95, 111, 82, 0.3))">
            🐸
          </div>
          
          {/* Floating Leaves/Lilypads */}
          <div className="absolute -bottom-10 -left-10 text-6xl opacity-40 rotate-12">🍃</div>
          <div className="absolute top-0 -right-5 text-5xl opacity-30 -rotate-12">🌿</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
