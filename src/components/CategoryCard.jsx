export default function CategoryCard({ categoryName, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all duration-200 hover:shadow-md hover:border-blue-200 active:scale-[0.98] text-left"
    >
      <div className="flex items-center space-x-3">
        {/* Ikon Lingkaran Dekoratif */}
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
          {categoryName.charAt(0).toUpperCase()}
        </div>
        
        <div>
          <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-100">
            {categoryName}
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Lihat semua rekomendasi produk
          </p>
        </div>
      </div>

      {/* Tanda Panah Indikator */}
      <svg 
        className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}