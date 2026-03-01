import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { type Product, formatPrice } from '@/data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`} className="group block">
        <div className="relative overflow-hidden bg-gray-50 border border-transparent group-hover:border-black transition-all duration-300">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
            {product.isPreOrder && (
              <span className="bg-red-600 text-white font-inter font-bold text-xs tracking-widest px-2 py-1 uppercase">
                PRE-ORDER
              </span>
            )}
            {!product.isPreOrder && (
              <span className="bg-black text-white font-inter font-bold text-xs tracking-widest px-2 py-1 uppercase">
                READY
              </span>
            )}
            {product.isNew && (
              <span className="bg-white border border-black text-black font-inter font-bold text-xs tracking-widest px-2 py-1 uppercase">
                NEW
              </span>
            )}
          </div>

          {/* Image */}
          <div className="aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
            <span className="bg-red-600 text-white font-inter font-bold text-xs tracking-widest px-6 py-2 uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              LIHAT DETAIL
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="pt-3 pb-1">
          <p className="font-inter text-xs text-gray-500 uppercase tracking-widest mb-1">
            {product.category === 'tshirt' ? 'T-SHIRT' :
             product.category === 'hoodie' ? 'HOODIE' :
             product.category === 'pants' ? 'PANTS' : 'ACCESSORIES'}
          </p>
          <h3 className="font-oswald font-semibold text-base text-black group-hover:text-red-600 transition-colors duration-200 leading-tight">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-inter font-bold text-sm text-black">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-inter text-xs text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {product.isPreOrder && (
            <p className="font-inter text-xs text-red-500 mt-1">
              Est. 25 hari kerja
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
