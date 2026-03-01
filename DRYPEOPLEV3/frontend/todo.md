# DRY PEOPLE - Streetwear Brand Website

## Design Guidelines

### Design References
- Supreme.com: Bold typography, red/white scheme, minimal layout
- Off-White: Clean grid, premium feel, bold labels
- Style: Bold Streetwear + Dark Accents + Urban Modern

### Color Palette
- Primary Red: #E8001D (Brand Red)
- Dark Red: #B0001A (Hover/Accent)
- Pure White: #FFFFFF
- Off White: #F5F5F5
- Deep Black: #0A0A0A
- Dark Gray: #1A1A1A
- Mid Gray: #333333
- Light Gray: #888888

### Typography
- Brand/Logo: Bebas Neue (bold display)
- Headings: Oswald font-weight 700
- Body: Inter font-weight 400/500
- Labels: Inter font-weight 700 uppercase

### Key Component Styles
- Buttons: Red bg, white text, 0px rounded (sharp edges streetwear style), hover: dark red
- Cards: White bg, black border on hover, sharp corners
- PRE-ORDER badge: Red bg, white text, bold uppercase
- READY STOCK badge: Black bg, white text

### Images (CDN URLs)
- hero-banner: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/59b72651-4b0a-4bcf-9599-ec03eb40d274.png
- product-tshirt-white: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/dcabf9e4-6736-42d2-848c-072dca2a6f9a.png
- product-tshirt-black: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/7941faf1-f4f0-475a-ac02-54740caeb99d.png
- product-hoodie-red: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/a21a8a44-67e9-4e70-8ddf-23c95d28479f.png
- product-pants-black: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/618652ae-0537-49e7-9b63-7d3449cf8ced.png
- product-cap-white: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/611c6110-5033-4066-a9fd-3d8a6bd1ab86.png
- about-lifestyle: https://mgx-backend-cdn.metadl.com/generate/images/979242/2026-02-19/d7a8b8b0-c796-4e71-83e8-6dda1cc1185c.png

---

## Development Tasks

1. **index.html** - Update title to DRY PEOPLE, add Google Fonts (Bebas Neue, Oswald, Inter)
2. **src/data/products.ts** - Product data with name, price, image, sizes, isPreOrder flag, category
3. **src/pages/Index.tsx** - Homepage: SplashScreen welcome animation + Hero + Featured Products + About section
4. **src/pages/Catalog.tsx** - Full catalog page with filter by category, product grid
5. **src/pages/ProductDetail.tsx** - Product detail with size selector + WhatsApp order button
6. **src/components/Navbar.tsx** - Sticky navbar with logo, nav links, mobile menu
7. **src/components/ProductCard.tsx** - Product card with PRE-ORDER/READY badge, hover effects
8. **src/components/Footer.tsx** - Footer with brand info, links, social media
9. **src/App.tsx** - Routes for /, /catalog, /product/:id
10. **src/index.css** - Global styles, custom animations, font imports
