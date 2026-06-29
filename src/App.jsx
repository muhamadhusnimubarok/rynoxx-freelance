import { useState, useEffect } from 'react';
import Home from './pages/Home';
import ProductList from './pages/ProductList';

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [currentPage, setCurrentPage] = useState('home'); 
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    // ID Spreadsheet lu diambil dari link publik asli lu
    const spreadsheetId = "1sSsgDjX8RDWMFNDgCJi-pikciuf9XBGn_VVvhg-0mRKR5ckd9sHGxLA3uo_X69PKjrGkpDDXsYJW60P"; 
    
    // Jalur sakti data instan Google Sheets (Format JSON)
    const googleSheetsJsonUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json`;

    fetch(googleSheetsJsonUrl)
      .then(res => res.text())
      .then(data => {
        // Bersihkan pembungkus fungsi bawaan Google API agar didapat JSON murni
        const r = data.match(/google\.visualization\.Query\.setResponse\(([\s\S\s]*)\);/);
        if (!r) return;
        
        const obj = JSON.parse(r[1]);
        const table = obj.table;
        const rows = table.rows;
        
        // Baca nama kolom dari baris ke-1 otomatis, spasi diganti underscore (_)
        const columns = table.cols.map(col => col.label?.toLowerCase().trim().replace(/\s+/g, '_') || '');

        // Mapping baris spreadsheet menjadi array of object
        const cleanData = rows.map((row, index) => {
          const item = {};
          row.c.forEach((cell, i) => {
            const columnName = columns[i];
            if (columnName) {
              // Jika cell ada nilainya, ambil value 'v'-nya. Jika kosong, beri string kosong.
              item[columnName] = cell ? (cell.v !== null ? String(cell.v) : '') : '';
            }
          });
          // Jaga-jaga kalau kolom 'id' kosong di sheets, kita auto-generate pakai index
          if (!item.id) item.id = String(index + 1);
          return item;
        }).filter(item => item.nama_produk); // Validasi: Hanya ambil baris yang ada nama produknya

        const uniqueCategories = [...new Set(cleanData.map(item => item.kategori).filter(Boolean))];

        setProducts(cleanData);
        setCategories(uniqueCategories);

        // Ambil parameter URL "?kategori=" saat pertama kali load web
        const queryParams = new URLSearchParams(window.location.search);
        const categoryParam = queryParams.get('kategori');

        if (categoryParam && uniqueCategories.includes(categoryParam)) {
          setSelectedCategory(categoryParam);
          setCurrentPage('products');
        }

        setLoading(false);
      })
      .catch(error => {
        console.error("Gagal memuat data instan dari Google Sheets:", error);
        setLoading(false);
      });
  }, []);

  const navigateToCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    setCurrentPage('products');
    
    const newUrl = `${window.location.pathname}?kategori=${encodeURIComponent(categoryName)}`;
    window.history.pushState({}, '', newUrl);
  };

  const navigateToHome = () => {
    setSelectedCategory('');
    setCurrentPage('home');
    
    window.history.pushState({}, '', window.location.pathname);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-500 selection:text-white">
      {currentPage === 'home' ? (
        <Home categories={categories} onSelectCategory={navigateToCategory} />
      ) : (
        <ProductList 
          category={selectedCategory} 
          products={products.filter(p => p.kategori === selectedCategory)} 
          onBack={navigateToHome} 
        />
      )}
    </div>
  );
}