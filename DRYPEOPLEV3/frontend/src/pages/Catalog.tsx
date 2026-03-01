import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState('all');
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  useEffect(() => {
    const filter = searchParams.get('filter');
    if (filter) {
      if (filter === 'preorder') {
        setActiveFilter('preorder');
      } else {
        setActiveFilter(filter);
      }
    }
  }, [searchParams]);

  const handleFilter = (value: string) => {
    setActiveFilter(value);
    if (value === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: value });
    }
    setShowMobileFilter(false);
  };

  const filteredProducts = products.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'preorder') return p.isPreOrder;
    return p.category === activeFilter;
  });

  const filterOptions = [
    ...categories,
    { value: 'preorder', label: 'Pre-Order' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Page Header */}
      <section className="bg-black pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-inter text-xs text-red-500 tracking-[0.4em] uppercase mb-2">
              SEMUA PRODUK
            </p>
            <h1 className="font-bebas text-6xl md:text-7xl text-white tracking-wide">
              CATALOG
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Red Accent Line */}
      <div className="h-1 bg-red-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8">
          {/* Desktop Filters */}
          <div className="hidden md:flex items-center gap-2 flex-wrap">
            {filterOptions.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleFilter(cat.value)}
                className={`font-inter font-semibold text-xs tracking-widest px-4 py-2 border transition-all duration-200 ${
                  activeFilter === cat.value
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-black border-gray-300 hover:border-black'
                }`}
              >
                {cat.label.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="md:hidden flex items-center gap-2 font-inter font-semibold text-xs tracking-widest px-4 py-2 border border-black"
          >
            <Filter size={14} />
            FILTER
          </button>

          {/* Product Count */}
          <p className="font-inter text-sm text-gray-500">
            {filteredProducts.length} produk
          </p>
        </div>

        {/* Mobile Filter Panel */}
        {showMobileFilter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mb-6 border border-gray-200 p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-inter font-bold text-sm tracking-widest">FILTER</span>
              <button onClick={() => setShowMobileFilter(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => handleFilter(cat.value)}
                  className={`font-inter font-semibold text-xs tracking-widest px-4 py-2 border transition-all duration-200 ${
                    activeFilter === cat.value
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-gray-300'
                  }`}
                >
                  {cat.label.toUpperCase()}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Active Filter Tag */}
        {activeFilter !== 'all' && (
          <div className="flex items-center gap-2 mb-6">
            <span className="font-inter text-xs text-gray-500">Filter aktif:</span>
            <span className="flex items-center gap-1 bg-black text-white font-inter font-bold text-xs tracking-widest px-3 py-1">
              {filterOptions.find(f => f.value === activeFilter)?.label.toUpperCase()}
              <button onClick={() => handleFilter('all')} className="ml-1 hover:text-red-400">
                <X size={12} />
              </button>
            </span>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-bebas text-4xl text-gray-300 tracking-wide mb-2">NO PRODUCTS FOUND</p>
            <p className="font-inter text-sm text-gray-400">Coba filter yang lain</p>
            <button
              onClick={() => handleFilter('all')}
              className="mt-6 font-inter font-bold text-xs tracking-widest px-6 py-3 bg-black text-white hover:bg-red-600 transition-colors"
            >
              LIHAT SEMUA
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
