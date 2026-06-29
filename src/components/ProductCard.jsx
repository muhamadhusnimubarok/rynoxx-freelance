import { useState } from 'react';

export default function ProductCard({ product }) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = (e) => {
    e.preventDefault(); // Mencegah klik card ikutan membuka link affiliate
    navigator.clipboard.writeText(product.link_affiliate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatRupiah = (angka) => {
    if (!angka) return 'Rp 0';
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR', 
      minimumFractionDigits: 0 
    }).format(angka);
  };

  return (
    <a 
      href={product.link_affiliate}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-white rounded-2xl border border-gray-100/80 shadow-sm overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-md hover:border-gray-200 hover:-translate-y-0.5 active:scale-[0.99]"
    >
      {/* 1. Gambar Produk dengan Efek Zoom on Hover */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img 
          src={product.url_gambar} 
          alt={product.nama_produk} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.tag && (
          <span className="absolute top-2 left-2 bg-gray-900/90 backdrop-blur-sm text-white text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-sm tracking-wide">
            {product.tag}
          </span>
        )}
      </div>

      {/* 2. Detail Informasi */}
      <div className="p-3 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-[13px] font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
            {product.nama_produk}
          </h3>
          <p className="text-[10px] text-gray-400 mt-1 line-clamp-1">
            {product.deskripsi || "Rekomendasi produk pilihan terbaik."}
          </p>
        </div>
        
        {/* 3. Harga & Utility Actions */}
        <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between gap-1">
          <div>
            <p className="text-[9px] text-gray-400 font-medium uppercase tracking-wider">Harga terbaik</p>
            <p className="text-orange-500 font-extrabold text-[13px] sm:text-[14px] leading-none mt-0.5">
              {formatRupiah(product.harga)}
            </p>
          </div>
          
          {/* Tombol Copy Link yang Aman */}
          <button 
            onClick={handleCopyLink}
            className={`p-2 rounded-xl transition-all border ${
              copied 
                ? 'bg-green-50 border-green-200 text-green-600' 
                : 'bg-gray-50 border-gray-100 text-gray-400 hover:text-gray-600 hover:bg-gray-100'
            }`}
            title="Salin tautan"
          >
            {copied ? (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </a>
  );
}