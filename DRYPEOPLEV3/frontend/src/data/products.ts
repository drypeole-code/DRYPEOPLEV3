export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'tshirt' | 'hoodie' | 'pants' | 'accessories';
  sizes: string[];
  isPreOrder: boolean;
  description: string;
  stock?: number;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'DRY PEOPLE BOXY HITAM 210GSM',
    price: 125000,
    originalPrice: 199000,
    image: 'https://i.ibb.co.com/nh953FB/KAOS-1.png',
    category: 'tshirt',
    sizes: ['S', 'M', 'L', 'XL'],
    isPreOrder: false,
    description: 'Dibuat dari bahan cotton combed 210 GSM yang lebih tebal, lembut, dan nyaman dipakai sepanjang hari. Mengusung potongan boxy dengan siluet lebar yang proporsional, memberikan tampilan modern, clean, dan tetap stylish untuk berbagai aktivitas. Cocok dipadukan dengan berbagai outfit untuk gaya kasual yang standout.',
    stock: 5,
    isNew: true,
  },
  {
    id: '2',
    name: 'DRY PEOPLE OFFCIAL',
    price: 125000,
    originalPrice: 199000,
    image: 'https://i.ibb.co.com/N2ksn2xq/Whats-App-Image-2026-02-22-at-12-50-23.png',
    category: 'tshirt',
    sizes: ['S', 'M', 'L', 'XL'],
    isPreOrder: false,
    description: 'Dibuat dari bahan 100% Heavy Cotton 210 GSM yang lebih tebal, lembut, dan nyaman dipakai sepanjang hari. Mengusung potongan boxy dengan siluet lebar yang proporsional, memberikan tampilan modern, clean, dan tetap stylish untuk berbagai aktivitas. Cocok dipadukan dengan berbagai outfit untuk gaya kasual yang standout.',
    stock: 5,
  },
  {
    id: '3',
    name: 'DRY PEOPLE',
    price: 0,
    image: 'https://i.ibb.co.com/DPz5WHbP/Whats-App-Image-2026-01-04-at-18-16-23.png',
    category: 'tshirt',
    sizes: ['S', 'M', 'L', 'XL'],
    isPreOrder: true,
    description: 'ARTIKEL TERBARU DRY PEOPLE dengan warna hitam bold. Bahan Heavy Cotton premium 210 GSM tebal dan hangat. Desain eksklusif dengan grafis putih yang mencolok. PRE-ORDER - estimasi pengiriman 25 hari kerja.',
    isNew: true,
  },
  {
    id: '4',
    name: 'DRY PEOPLE',
    price: 0,
    image: 'https://i.ibb.co.com/DPz5WHbP/Whats-App-Image-2026-01-04-at-18-16-23.png',
    category: 'tshirt',
    sizes: ['S', 'M', 'L', 'XL'],
    isPreOrder: true,
    description: 'Cargo pants hitam dengan detail merah khas DRY PEOPLE. Multi-pocket design, bahan ripstop yang kuat dan tahan lama. Perfect match dengan koleksi kaos DRY PEOPLE. PRE-ORDER - estimasi pengiriman 14 hari kerja.',
  },
  {
    id: '5',
    name: 'DRY PEOPLE',
    price: 0,
    image: 'https://i.ibb.co.com/DPz5WHbP/Whats-App-Image-2026-01-04-at-18-16-23.png',
    category: 'tshirt',
    sizes: ['ONE SIZE'],
    isPreOrder: true,
    description: '-',
    stock: 0,
  },
  {
    id: '6',
    name: 'KITA BAKALAN KELUARIN ARTIKEL APA YA',
    price: 0,
    image: 'https://i.ibb.co.com/9mPrKpmm/Chat-GPT-Image-Feb-22-2026-12-54-31-PM.png',
    category: 'tshirt',
    sizes: ['S', 'M', 'L', 'XL'],
    isPreOrder: true,
    description: '-',
    isNew: true,
  },
];

export const categories = [
  { value: 'all', label: 'Semua Produk' },
  { value: 'tshirt', label: 'T-Shirt' },
  { value: 'hoodie', label: 'Hoodie' },
  { value: 'pants', label: 'Pants' },
  { value: 'accessories', label: 'Accessories' },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};
