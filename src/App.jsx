import React from 'react';
import Hero from './components/Hero';
import Why from './components/Why';
import ProductList from './components/ProductList';
import CTA from './components/CTA';
import SocialProof from './components/SocialProof';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSkull } from '@fortawesome/free-solid-svg-icons';

function App() {
  return (
    <div className="min-h-screen font-sans text-gray-900 bg-f7fafc selection:bg-deep-sky selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-deep-sky rounded-lg flex items-center justify-center text-white text-xl">
              <FontAwesomeIcon icon={faSkull} />
            </div>
            <span className="text-2xl font-black text-gray-800 tracking-tighter uppercase whitespace-nowrap">
              The Beast <span className="text-deep-sky font-normal">Parfume</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-widest text-gray-600">
            <a href="#why" className="hover:text-deep-sky transition-colors">Experience</a>
            <a href="#products" className="hover:text-deep-sky transition-colors">Collection</a>
            <a href="https://wa.me/08123456789" className="bg-deep-sky text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">Order Now</a>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <Hero />
        <Why />
        <ProductList />
        <SocialProof />
        <CTA />
      </main>

      {/* Footer */}
      <footer className="py-12 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center gap-2 justify-center mb-6">
            <div className="w-8 h-8 bg-gray-400 rounded-lg flex items-center justify-center text-white text-sm">
              <FontAwesomeIcon icon={faSkull} />
            </div>
            <span className="text-xl font-black text-gray-400 tracking-tighter uppercase">
              The Beast
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 The Beast Parfume. All rights reserved. <br className="md:hidden" />
            Designed for those who dare to be different.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
