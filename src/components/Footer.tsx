'use client';

import React from 'react';
import { Mail, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-moss text-cream py-16 px-6 md:px-12 lg:px-24 rounded-t-[3rem]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-3xl font-fredoka mb-4">Join the Pond</h2>
            <p className="text-cream/70 mb-8 max-w-md">
              Sign up for our newsletter to get updates on new frog releases and secret discounts.
            </p>
            <div className="flex gap-2 max-w-sm">
              <div className="relative flex-grow">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-moss" size={20} />
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full pl-10 pr-4 py-3 rounded-full bg-cream text-moss focus:outline-none focus:ring-2 focus:ring-sage"
                />
              </div>
              <button className="px-6 py-3 bg-accent-orange text-white rounded-full font-bold hover:bg-accent-brown transition-colors">
                Join
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-fredoka text-xl mb-4">Shop</h3>
              <ul className="space-y-2 text-cream/70 text-sm">
                <li><a href="#" className="hover:text-sage transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-sage transition-colors">Best Sellers</a></li>
                <li><a href="#" className="hover:text-sage transition-colors">Frog Decor</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-fredoka text-xl mb-4">About</h3>
              <ul className="space-y-2 text-cream/70 text-sm">
                <li><a href="#" className="hover:text-sage transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-sage transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-sage transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-fredoka text-xl mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"><Twitter size={20} /></a>
                <a href="#" className="p-2 bg-cream/10 rounded-full hover:bg-cream/20 transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <p>© 2026 Frogtiles. All ribbits reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cream transition-colors">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
