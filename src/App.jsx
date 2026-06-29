import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import Home from './pages/Home';
import ProductList from './pages/ProductList';

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [currentPage, setCurrentPage] = useState('home'); 
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    const googleSheetsCsvUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSsgDjX8RDWMFNDgCJi-pikciuf9XBGn_VVvhg-0mRKR5ckd9sHGxLA3uo_X69PKjrGkpDDXsYJW60P/pub?output=csv";

    Papa.parse(googleSheetsCsvUrl, {
      download: true,
      header: true,
      complete: (results) => {
        const cleanData = results.data.filter(item => item.id);
        setProducts(cleanData);

        const uniqueCategories = [...new Set(cleanData.map(item => item.kategori))];
        setCategories(uniqueCategories);

        const queryParams = new URLSearchParams(window.location.search);
        const categoryParam = queryParams.get('kategori');

        if (categoryParam && uniqueCategories.includes(categoryParam)) {
          setSelectedCategory(categoryParam);
          setCurrentPage('products');
        }

        setLoading(false);
      },
      error: (error) => {
        console.error("Gagal memuat data dari Google Sheets:", error);
        setLoading(false);
      }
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