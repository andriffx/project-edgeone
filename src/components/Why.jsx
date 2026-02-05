import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGem, faBolt, faMask, faWind } from '@fortawesome/free-solid-svg-icons';

const Why = () => {
  const reasons = [
    {
      icon: faGem,
      title: "Kualitas Premium",
      desc: "Dibuat dari konsentrat minyak wangi terbaik yang diimpor langsung, menjamin kemewahan di setiap semprotan."
    },
    {
      icon: faBolt,
      title: "Sangat Tahan Lama",
      desc: "Dirancang untuk bertahan 12-24 jam. Wangimu akan tetap ada bahkan setelah hari yang panjang berakhir."
    },
    {
      icon: faMask,
      title: "Karakter Unik",
      desc: "Setiap varian memiliki karakter yang kuat dan beda dari parfum pasaran. Jadilah unik, jadilah The Beast."
    },
    {
      icon: faWind,
      title: "Sillage Luar Biasa",
      desc: "Meninggalkan jejak wangi yang memikat bagi siapa saja yang kamu lewati. Pusat perhatian kini milikmu."
    }
  ];

  return (
    <section id="why" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-deep-sky mb-4">Mengapa Memilih The Beast?</h2>
          <div className="w-24 h-1 bg-blue-sky mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {reasons.map((item, index) => (
            <div key={index} className="p-8 bg-f7fafc rounded-2xl border-b-4 border-blue-sky hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-blue-sky/10 rounded-full flex items-center justify-center mb-6 text-deep-sky text-2xl">
                <FontAwesomeIcon icon={item.icon} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Why;
