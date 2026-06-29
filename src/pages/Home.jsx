import CategoryCard from '../components/CategoryCard';

export default function Home({ categories, onSelectCategory }) {
    return (
        <div className="max-w-md mx-auto px-4 py-8 sm:max-w-xl md:max-w-2xl">
            <div className="text-center mb-10 mt-4">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                    <span className="block text-gray-900 font-black">RYNOXX</span>
                    <span className="block mt-1 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-black tracking-wide">
                        KATALOG
                    </span>
                </h1>
                <p className="text-sm text-gray-500 mt-2 font-medium">
                    Tempat Racun Produk Pilihan Terbaik & Paling Worth It!
                </p>
            </div>

            <div className="space-y-4">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                    Pilih Kategori Katalog
                </h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {categories.map((cat, idx) => (
                        <CategoryCard
                            key={idx}
                            categoryName={cat}
                            onClick={() => onSelectCategory(cat)}
                        />
                    ))}
                </div>
            </div>

            <div className="text-center mt-16 text-xs text-gray-400">
                &copy; 2026 Rynoxx Katalog.
            </div>
        </div>
    );
}