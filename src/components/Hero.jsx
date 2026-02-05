import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[80vh] flex items-center justify-center bg-blue-sky bg-linear-to-br from-blue-sky to-deep-sky overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-light rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-md">
          Lepaskan Karaktermu dengan <span className="text-primary-dark">The Beast Parfume</span>
        </h1>
        <p className="text-xl md:text-2xl text-white opacity-90 mb-10 max-w-2xl mx-auto font-medium">
          Wangi yang tidak hanya sekadar aroma, tetapi sebuah pernyataan jati diri. Jadilah yang paling dominan di setiap ruangan.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a 
            href="#products" 
            className="bg-white text-deep-sky px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-transform hover:-translate-y-1"
          >
            Lihat Koleksi
          </a>
          <a 
            href="#why" 
            className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-deep-sky transition-all shadow-sm"
          >
            Kenapa Kami?
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
