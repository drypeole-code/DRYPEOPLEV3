import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Clock, CheckCircle, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products, formatPrice } from '@/data/products';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);

  const product = products.find((p) => p.id === id);
  const relatedProducts = products.filter((p) => p.id !== id && p.category === product?.category).slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="font-bebas text-5xl text-gray-300 tracking-wide mb-4">PRODUCT NOT FOUND</p>
          <Link to="/catalog" className="font-inter font-bold text-sm tracking-widest text-red-600 hover:underline">
            KEMBALI KE CATALOG
          </Link>
        </div>
      </div>
    );
  }

  const handleOrder = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }

    const whatsappNumber = '6281234567890';
    const message = encodeURIComponent(
      `Halo DRY PEOPLE! 👋\n\nSaya ingin memesan:\n\n` +
      `*Produk:* ${product.name}\n` +
      `*Ukuran:* ${selectedSize}\n` +
      `*Harga:* ${formatPrice(product.price)}\n` +
      `*Status:* ${product.isPreOrder ? 'PRE-ORDER (Est. 14 hari kerja)' : 'READY STOCK'}\n\n` +
      `Mohon konfirmasi ketersediaan dan info pembayaran. Terima kasih! 🙏`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 font-inter text-xs text-gray-400">
            <Link to="/" className="hover:text-red-500 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/catalog" className="hover:text-red-500 transition-colors">Catalog</Link>
            <ChevronRight size={12} />
            <span className="text-black truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>

        {/* Product Detail */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="relative bg-gray-50 overflow-hidden">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  {product.isPreOrder ? (
                    <span className="bg-red-600 text-white font-inter font-bold text-xs tracking-widest px-3 py-1.5 uppercase">
                      PRE-ORDER
                    </span>
                  ) : (
                    <span className="bg-black text-white font-inter font-bold text-xs tracking-widest px-3 py-1.5 uppercase">
                      READY STOCK
                    </span>
                  )}
                  {product.isNew && (
                    <span className="bg-white border border-black text-black font-inter font-bold text-xs tracking-widest px-3 py-1.5 uppercase">
                      NEW
                    </span>
                  )}
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover"
                />
              </div>

              {/* Back Button */}
              <button
                onClick={() => navigate(-1)}
                className="mt-4 flex items-center gap-2 font-inter text-sm text-gray-500 hover:text-black transition-colors"
              >
                <ArrowLeft size={16} />
                Kembali
              </button>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col"
            >
              {/* Category */}
              <p className="font-inter text-xs text-red-600 tracking-[0.3em] uppercase mb-2">
                {product.category === 'tshirt' ? 'T-SHIRT' :
                 product.category === 'hoodie' ? 'HOODIE' :
                 product.category === 'pants' ? 'PANTS' : 'ACCESSORIES'}
              </p>

              {/* Name */}
              <h1 className="font-oswald font-bold text-3xl md:text-4xl text-black leading-tight mb-4">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="font-inter font-bold text-2xl text-black">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-inter text-base text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="bg-red-100 text-red-600 font-inter font-bold text-xs px-2 py-1">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                )}
              </div>

              {/* Status Info */}
              <div className={`flex items-center gap-2 p-3 mb-6 ${product.isPreOrder ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
                {product.isPreOrder ? (
                  <>
                    <Clock size={16} className="text-red-600 flex-shrink-0" />
                    <div>
                      <p className="font-inter font-bold text-xs text-red-600 tracking-widest uppercase">PRE-ORDER</p>
                      <p className="font-inter text-xs text-red-500">Estimasi pengiriman 14 hari kerja setelah pembayaran</p>
                    </div>
                  </>
                ) : (
                  <>
                    <CheckCircle size={16} className="text-green-600 flex-shrink-0" />
                    <div>
                      <p className="font-inter font-bold text-xs text-green-600 tracking-widest uppercase">READY STOCK</p>
                      <p className="font-inter text-xs text-green-500">Stok tersedia, siap dikirim hari ini</p>
                    </div>
                  </>
                )}
              </div>

              {/* Size Selector */}
              {product.sizes[0] !== 'ONE SIZE' ? (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-inter font-bold text-sm tracking-widest uppercase">
                      PILIH UKURAN
                    </p>
                    {selectedSize && (
                      <span className="font-inter text-xs text-gray-500">
                        Dipilih: <strong>{selectedSize}</strong>
                      </span>
                    )}
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError(false);
                        }}
                        className={`w-14 h-14 font-inter font-bold text-sm border-2 transition-all duration-200 ${
                          selectedSize === size
                            ? 'bg-black text-white border-black'
                            : sizeError
                            ? 'border-red-500 text-red-500 hover:border-black hover:text-black'
                            : 'border-gray-300 text-black hover:border-black'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {sizeError && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-inter text-xs text-red-500 mt-2"
                    >
                      ⚠️ Pilih ukuran terlebih dahulu sebelum memesan!
                    </motion.p>
                  )}
                </div>
              ) : (
                <div className="mb-6">
                  <p className="font-inter font-bold text-sm tracking-widest uppercase mb-3">UKURAN</p>
                  <button
                    onClick={() => setSelectedSize('ONE SIZE')}
                    className={`px-6 h-12 font-inter font-bold text-sm border-2 transition-all duration-200 ${
                      selectedSize === 'ONE SIZE'
                        ? 'bg-black text-white border-black'
                        : 'border-gray-300 text-black hover:border-black'
                    }`}
                  >
                    ONE SIZE
                  </button>
                </div>
              )}

              {/* Order Button */}
              <button
                onClick={handleOrder}
                className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-inter font-bold text-sm tracking-widest py-4 px-8 transition-all duration-200 mb-4 group"
              >
                <MessageCircle size={18} />
                ORDER VIA WHATSAPP
              </button>

              {/* Size Guide Note */}
              {!selectedSize && product.sizes[0] !== 'ONE SIZE' && (
                <p className="font-inter text-xs text-gray-400 text-center mb-4">
                  * Pilih ukuran untuk melanjutkan pemesanan
                </p>
              )}

              {/* Description */}
              <div className="border-t border-gray-100 pt-6 mt-2">
                <p className="font-inter font-bold text-xs tracking-widest uppercase mb-3 text-gray-500">DESKRIPSI PRODUK</p>
                <p className="font-inter text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Size Guide */}
              {product.sizes[0] !== 'ONE SIZE' && (
                <div className="border-t border-gray-100 pt-6 mt-6">
                  <p className="font-inter font-bold text-xs tracking-widest uppercase mb-3 text-gray-500">PANDUAN UKURAN</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-inter">
                      <thead>
                        <tr className="bg-black text-white">
                          <th className="px-3 py-2 text-left tracking-widest">SIZE</th>
                          <th className="px-3 py-2 text-center tracking-widest">LEBAR DADA</th>
                          <th className="px-3 py-2 text-center tracking-widest">PANJANG</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { size: 'S', chest: '56 cm', length: '66 cm' },
                          { size: 'M', chest: '58 cm', length: '68 cm' },
                          { size: 'L', chest: '60 cm', length: '70 cm' },
                          { size: 'XL', chest: '62 cm', length: '72 cm' },
                        ].map((row, i) => (
                          <tr key={row.size} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                            <td className="px-3 py-2 font-bold">{row.size}</td>
                            <td className="px-3 py-2 text-center text-gray-600">{row.chest}</td>
                            <td className="px-3 py-2 text-center text-gray-600">{row.length}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-bebas text-4xl text-black tracking-wide mb-8">
                PRODUK TERKAIT
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((p, index) => (
                  <ProductCard key={p.id} product={p} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}
