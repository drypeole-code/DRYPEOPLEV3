import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

// Splash Screen Component
const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div className="text-center">
        {/* Animated Red Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-1 bg-red-600 mb-8 origin-left"
          style={{ width: '200px', margin: '0 auto 2rem' }}
        />

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h1 className="font-bebas text-7xl md:text-9xl text-white tracking-widest leading-none">
            DRY
          </h1>
          <h1 className="font-bebas text-7xl md:text-9xl text-red-600 tracking-widest leading-none">
            PEOPLE
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="font-inter text-xs text-gray-400 tracking-[0.4em] uppercase mt-4"
        >
          SLOW PROGRESS IS BETTER THAN NO PROGRESS
        </motion.p>

        {/* Loading Bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: 'linear' }}
          className="h-0.5 bg-red-600 mt-12 origin-left"
          style={{ width: '200px', margin: '3rem auto 0' }}
        />
      </div>
    </motion.div>
  );
};

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);
  const [showPromo, setShowPromo] = useState(false);
  const featuredProducts = products.slice(0, 4);

  useEffect(() => {
    if (!showSplash) {
      const timer = setTimeout(() => setShowPromo(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showPromo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white max-w-sm w-full p-8 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-red-600" />
              <button
                onClick={() => setShowPromo(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black"
              >
                ✕
              </button>
              <h3 className="font-bebas text-4xl mb-2">LIMITED OFFER</h3>
              <p className="font-inter text-gray-600 text-sm mb-6">
                Ambil diskon eksklusif untuk koleksi pertama Anda!
              </p>
              <div className="bg-gray-50 py-6 mb-6 border-2 border-dashed border-red-200 relative group">
                <div className="absolute -top-3 -left-3 bg-red-600 text-white text-[10px] px-2 py-1 font-bold rotate-[-10deg] shadow-lg">TICKET</div>
                <span className="font-bebas text-7xl text-red-600 block">20% OFF</span>
                <p className="font-inter text-[10px] text-gray-400 mt-2 tracking-[0.2em]">VALID FOR ALL ITEMS</p>
              </div>
              <div className="mb-6 p-3 bg-red-50 rounded-sm inline-block">
                <p className="font-inter text-xs text-red-800 font-bold uppercase tracking-widest">Gunakan Kode: <span className="text-sm select-all cursor-pointer bg-white px-2 py-1 border border-red-200 ml-1">DRYFIRST20</span></p>
              </div>
              <button
                onClick={() => setShowPromo(false)}
                className="w-full bg-black text-white font-inter font-bold text-sm tracking-widest py-4 hover:bg-red-600 transition-colors"
              >
                KLAIM DISKON
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showSplash ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-white"
      >
        <Navbar />

        {/* Hero Section */}
        <section className="relative min-h-screen bg-black overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://i.ibb.co.com/9mPrKpmm/Chat-GPT-Image-Feb-22-2026-12-54-31-PM.png"
              alt="DRY PEOPLE Hero"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center min-h-screen pt-16">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: showSplash ? 0 : 1, x: showSplash ? -60 : 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <p className="font-inter text-xs text-red-500 tracking-[0.4em] uppercase mb-4">
                  NEW COLLECTION 2026
                </p>
                <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide mb-2">
                  BELIEVE 
                </h1>
                <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-red-600 leading-none tracking-wide mb-6">
                  IN YOURSELF.
                </h1>
                <p className="font-inter text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-md">
                  Streetwear untuk mereka yang berani tampil beda. Koleksi terbaru DRY PEOPLE hadir dengan desain bold dan bahan premium.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/catalog"
                    className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-inter font-bold text-sm tracking-widest px-8 py-4 transition-all duration-200 group"
                  >
                    SHOP NOW
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/catalog?filter=preorder"
                    className="inline-flex items-center justify-center gap-2 border border-white hover:border-red-500 text-white hover:text-red-500 font-inter font-bold text-sm tracking-widest px-8 py-4 transition-all duration-200"
                  >
                    PRE-ORDER
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showSplash ? 0 : 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="font-inter text-xs text-gray-400 tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-0.5 h-8 bg-red-600"
            />
          </motion.div>
        </section>

        {/* Features Strip */}
        <section className="bg-red-600 py-4">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
              {[
                { icon: <Zap size={16} />, text: 'PREMIUM QUALITY' },
                { icon: <Shield size={16} />, text: 'ORIGINAL PRODUCT' },
                { icon: <Truck size={16} />, text: 'FREE ONGKIR SE-INDONESIA' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-white">
                  {item.icon}
                  <span className="font-inter font-bold text-xs tracking-widest">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4"
            >
              <div>
                <p className="font-inter text-xs text-red-600 tracking-[0.3em] uppercase mb-2">KOLEKSI TERBARU</p>
                <h2 className="font-bebas text-5xl md:text-6xl text-black tracking-wide">
                  FEATURED DROPS
                </h2>
              </div>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 font-inter font-bold text-sm tracking-widest text-black hover:text-red-600 transition-colors group"
              >
                LIHAT SEMUA
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* About / Lifestyle Section */}
        <section id="about" className="py-0 bg-black overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src="https://i.ibb.co.com/N2ksn2xq/Whats-App-Image-2026-02-22-at-12-50-23.jpg"
                alt="DRY PEOPLE Lifestyle"
                className="w-full h-full object-cover min-h-[400px]"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center p-12 md:p-16"
            >
              <div>
                <p className="font-inter text-xs text-red-500 tracking-[0.4em] uppercase mb-4">TENTANG KAMI</p>
                <h2 className="font-bebas text-5xl md:text-6xl text-white tracking-wide leading-tight mb-6">
                  WE ARE<br />
                  <span className="text-red-600">DRY PEOPLE</span>
                </h2>
                <p className="font-inter text-gray-400 text-sm leading-relaxed mb-4">
                  DRY PEOPLE lahir dari semangat anak muda Indonesia yang ingin tampil bold dan autentik. Kami percaya bahwa streetwear bukan sekadar pakaian — ini adalah identitas.
                </p>
                <p className="font-inter text-gray-400 text-sm leading-relaxed mb-8">
                  Setiap produk kami dirancang dengan detail yang cermat, menggunakan bahan premium, dan diproduksi secara lokal untuk mendukung industri fashion Indonesia.
                </p>
                <Link
                  to="/catalog"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-inter font-bold text-xs tracking-widest px-6 py-3 transition-colors group"
                >
                  EXPLORE COLLECTION
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pre-Order Banner */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-black p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div>
                <span className="inline-block bg-red-600 text-white font-inter font-bold text-xs tracking-widest px-3 py-1 mb-4">
                  PRE-ORDER OPEN
                </span>
                <h3 className="font-bebas text-4xl md:text-5xl text-white tracking-wide mb-2">
                  PESAN SEKARANG,<br />
                  <span className="text-red-600">TERIMA 25 HARI KERJA</span>
                </h3>
                <p className="font-inter text-gray-400 text-sm">
                  Produk pre-order diproduksi khusus sesuai pesanan. Garansi kualitas premium.
                </p>
              </div>
              <Link
                to="/catalog?filter=preorder"
                className="flex-shrink-0 inline-flex items-center gap-2 border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-inter font-bold text-sm tracking-widest px-8 py-4 transition-all duration-200 group"
              >
                LIHAT PRE-ORDER
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </motion.div>
    </>
  );
}
