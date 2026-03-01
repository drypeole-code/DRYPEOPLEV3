import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { href: '/', label: 'HOME' },
    { href: '/catalog', label: 'CATALOG' },
    { href: '#about', label: 'ABOUT' },
    { href: '#contact', label: 'CONTACT' },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.getElementById(href.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black shadow-lg shadow-black/50' : 'bg-black/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="font-bebas text-3xl text-white tracking-widest group-hover:text-red-500 transition-colors duration-200">
              DRY<span className="text-red-500 group-hover:text-white transition-colors duration-200">PEOPLE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`font-inter font-semibold text-sm tracking-widest transition-colors duration-200 ${
                    'text-gray-300 hover:text-red-500'
                  }`}
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`font-inter font-semibold text-sm tracking-widest transition-colors duration-200 ${
                    location.pathname === link.href
                      ? 'text-red-500'
                      : 'text-gray-300 hover:text-red-500'
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <Link to="/catalog" className="hidden md:flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-inter font-bold text-xs tracking-widest px-4 py-2 transition-colors duration-200">
              <ShoppingBag size={14} />
              SHOP NOW
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white hover:text-red-500 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black border-t border-gray-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                link.href.startsWith('#') ? (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="block w-full text-left py-3 font-inter font-semibold text-sm tracking-widest text-gray-300 hover:text-red-500 border-b border-gray-800 transition-colors"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`block py-3 font-inter font-semibold text-sm tracking-widest border-b border-gray-800 transition-colors ${
                      location.pathname === link.href ? 'text-red-500' : 'text-gray-300 hover:text-red-500'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              ))}
              <Link
                to="/catalog"
                className="block mt-4 text-center bg-red-600 hover:bg-red-700 text-white font-inter font-bold text-sm tracking-widest py-3 transition-colors"
              >
                SHOP NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
