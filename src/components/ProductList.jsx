import React, { useEffect, useState } from 'react';
import { getParfumes } from '../lib/contentful';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faStar } from '@fortawesome/free-solid-svg-icons';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getParfumes();
      setProducts(data);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section id="products" className="py-20 bg-f7fafc flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-deep-sky"></div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 bg-f7fafc">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-deep-sky mb-4">Koleksi Teratas Kami</h2>
          <p className="text-gray-600 max-w-xl mx-auto italic">Pilih karakter yang paling mendefinisikan siapa dirimu sebenarnya.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group relative">
              {product.featured && (
                <div className="absolute top-4 right-4 z-10 bg-deep-sky text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <FontAwesomeIcon icon={faStar} className="text-[10px]" /> Best Seller
                </div>
              )}
              
              <div className="h-72 overflow-hidden relative">
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-sky/10 flex items-center justify-center text-blue-sky/30">
                    No Image
                  </div>
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-deep-sky text-xs font-bold uppercase tracking-widest">{product.category}</span>
                  <span className="text-xl font-bold text-gray-800">Rp {Number(product.price).toLocaleString('id-ID')}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-deep-sky transition-colors">{product.name}</h3>
                <div className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed h-11 overflow-hidden">
                  {product.description ? (
                    typeof product.description === 'string' 
                      ? product.description 
                      : documentToReactComponents(product.description)
                  ) : (
                    "No description available."
                  )}
                </div>
                
                <a 
                  href={`https://wa.me/08123456789?text=Halo, saya tertarik dengan produk ${product.name}`}
                  className="w-full bg-blue-sky/10 text-deep-sky font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-deep-sky hover:text-white transition-all duration-300 shadow-sm"
                >
                  <FontAwesomeIcon icon={faShoppingCart} />
                  Pesan Sekarang
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
