'use client';

import React, { useEffect, useRef } from 'react';
import { Leaf, Heart, Recycle, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power2.out',
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <Heart className="text-accent-orange" />,
      title: "Handstitched",
      desc: "Each frog is uniquely crafted by artisans who love what they do."
    },
    {
      icon: <Recycle className="text-sage" />,
      title: "Eco-Friendly",
      desc: "Stuffed with 100% recycled fibers and organic cotton fabrics."
    },
    {
      icon: <Leaf className="text-olive" />,
      title: "Nature-Inspired",
      desc: "Colors and designs inspired by the beauty of the secret pond."
    },
    {
      icon: <Sparkles className="text-accent-brown" />,
      title: "Magic Inside",
      desc: "Wait until you feel how soft these ribbiting friends are."
    }
  ];

  return (
    <section ref={containerRef} className="py-24 px-6 md:px-12 lg:px-24 bg-cream overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-fredoka text-moss mb-4">Why Frogtiles?</h2>
          <p className="text-lg text-olive/70 max-w-2xl mx-auto">
            We believe in creating companions that bring comfort and a touch of nature's whimsy into your daily life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              ref={(el) => { if (el) itemsRef.current[idx] = el; }}
              className="p-8 rounded-3xl bg-cream-light border border-olive/10 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-fredoka text-moss mb-3">{feature.title}</h3>
              <p className="text-olive/70 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
