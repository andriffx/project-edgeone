import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const CTA = () => {
  return (
    <section className="py-20 bg-deep-sky relative overflow-hidden">
      <div className="absolute top-0 right-0 -transtion-x-1/2 translate-y-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-sky/20 rounded-full blur-2xl" />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Sudah Siap Menjadi <span className="underline decoration-4 decoration-white/30 underline-offset-8">The Beast</span>?
        </h2>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Jangan biarkan karaktermu tertimbun aroma biasa. Dapatkan The Beast Parfume sekarang juga dan mulailah mendominasi.
        </p>
        
        <a 
          href="https://wa.me/08123456789?text=Halo, saya tertarik dengan produk The Beast Parfume"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-4 bg-white text-deep-sky px-10 py-5 rounded-full font-extrabold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          <FontAwesomeIcon icon={faWhatsapp} className="text-2xl" />
          Hubungi via WhatsApp
        </a>
        
        <p className="mt-8 text-white/60 text-sm font-medium">
          Konsultasi Gratis • Pengiriman Seluruh Indonesia • Jaminan Original
        </p>
      </div>
    </section>
  );
};

export default CTA;
