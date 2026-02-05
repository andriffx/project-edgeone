import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft, faStar } from '@fortawesome/free-solid-svg-icons';

const SocialProof = () => {
  const testimonials = [
    {
      name: "Rionaldo",
      role: "Entrepreneur",
      text: "Pertama kali nyoba varian 'Midnight Alpha', langsung jadi parfum wajib buat meeting. Karakter wangi oud-nya bener-bener berkelas dan tahan seharian!",
      rating: 5
    },
    {
      name: "Siska Putri",
      role: "Fashion Enthusiast",
      text: "The Beast bukan cuma buat cowok, varian floral woody-nya unik banget. Tiap jalan di mall pasti ada yang nanya pakai parfum apa.",
      rating: 5
    },
    {
      name: "Adrian",
      role: "Gym Rat",
      text: "Even setelah keringetan abis workout, wanginya masih nempel. Projection-nya gila sih menurut gue. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Apa Kata Mereka?</h2>
          <p className="text-deep-sky font-bold uppercase tracking-widest text-sm">Real Testimonials from Real Users</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, idx) => (
            <div key={idx} className="p-10 bg-f7fafc rounded-3xl relative overflow-hidden group hover:bg-blue-sky/5 transition-colors duration-500 border border-transparent hover:border-blue-sky/20">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <FontAwesomeIcon icon={faQuoteLeft} size="4x" />
              </div>
              
              <div className="flex gap-1 text-yellow-400 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} size="xs" />
                ))}
              </div>
              
              <p className="text-gray-700 italic mb-8 leading-relaxed relative z-10">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-sky rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
