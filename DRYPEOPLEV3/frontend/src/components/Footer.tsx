import { Link } from 'react-router-dom';
import { Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const whatsappNumber = '6289506740917';

  return (
    <footer id="contact" className="bg-black text-white">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h2 className="font-bebas text-4xl tracking-widest mb-4">
              DRY<span className="text-red-500">PEOPLE</span>
            </h2>
            <p className="font-inter text-gray-400 text-sm leading-relaxed mb-6">
              Bold streetwear brand dari Indonesia. Kami percaya bahwa pakaian adalah ekspresi diri yang paling jujur. Stay dry, stay bold.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/drypeople"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition-colors duration-200"
              >
                <Instagram size={18} />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gray-700 flex items-center justify-center hover:border-red-500 hover:text-red-500 transition-colors duration-200"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-oswald font-bold text-sm tracking-widest uppercase mb-6 text-gray-300">
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/catalog', label: 'Catalog' },
                { href: '/catalog?filter=tshirt', label: 'T-Shirt' },
                { href: '/catalog?filter=hoodie', label: 'Hoodie' },
                { href: '/catalog?filter=accessories', label: 'Accessories' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-inter text-sm text-gray-400 hover:text-red-500 transition-colors duration-200 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-oswald font-bold text-sm tracking-widest uppercase mb-6 text-gray-300">
              CONTACT US
            </h3>
            <div className="space-y-4">
              <div>
                <p className="font-inter text-xs text-gray-500 uppercase tracking-widest mb-1">WhatsApp</p>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm text-gray-300 hover:text-red-500 transition-colors"
                >
                  +62 895-0674-0917
                </a>
              </div>
              <div>
                <p className="font-inter text-xs text-gray-500 uppercase tracking-widest mb-1">Instagram</p>
                <a
                  href="https://instagram.com/dry.ppl25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-sm text-gray-300 hover:text-red-500 transition-colors"
                >
                  @drypeople25
                </a>
              </div>
              <div>
                <p className="font-inter text-xs text-gray-500 uppercase tracking-widest mb-1">Order Hours</p>
                <p className="font-inter text-sm text-gray-300">Senin - Sabtu, 09.00 - 21.00 WIB</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-gray-500 tracking-wide">
            © 2026 DRY PEOPLE. All rights reserved.
          </p>
          <p className="font-inter text-xs text-gray-500 tracking-wide">
            Made with ❤️ in Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
