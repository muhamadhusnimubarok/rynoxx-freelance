import { useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function ProductList({ category, products, onBack }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => 
    p.nama_produk?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.deskripsi?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-md mx-auto bg-gray-50/50 min-h-screen sm:max-w-xl md:max-w-4xl pb-16 shadow-sm border-x border-gray-100">
      
      <div className="sticky top-0 z-20 bg-white/70 backdrop-blur-md border-b border-gray-100/80 px-4 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack} 
            className="p-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-full transition-all active:scale-95"
            title="Kembali ke Utama"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h2 className="font-extrabold text-lg text-gray-900 tracking-tight leading-tight">{category}</h2>
            <p className="text-[11px] text-gray-400 font-medium">{products.length} Barang Pilihan</p>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="text-[11px] font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-xl transition-all active:scale-95 flex items-center gap-1"
        >
          <span>Kategori Lain</span>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
       
      <div className="px-4 py-3 sticky top-[73px] z-10 bg-gradient-to-b from-white via-white to-transparent">
        <div className="relative shadow-sm rounded-2xl">
          <input 
            type="text" 
            placeholder={`Cari sesuatu di ${category}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-100 text-gray-800 text-sm rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 block pl-11 p-4 outline-none transition-all placeholder:text-gray-400"
          />
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="px-4 mt-2 grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-2 md:col-span-3 lg:col-span-4 text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 mx-1">
            <div className="text-4xl mb-3">📦</div>
            <p className="text-gray-400 text-xs font-semibold">Racun "{searchQuery}" belum terdaftar, bro.</p>
          </div>
        )}
      </div>
      
    </div>
  )
}