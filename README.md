# BENJY - Premium E-Commerce Store

A modern, responsive e-commerce website for BENJY, a premium clothing brand inspired by the structure and design of leading fashion retailers like Nike and Adidas.

## 🎯 Features

- **Modern Hero Section**: Eye-catching full-screen hero with CTA buttons
- **Responsive Navigation**: Sticky header with mobile-friendly menu
- **Product Showcase**: Grid layout with product filtering by category
- **Product Cards**: Interactive cards with hover effects and quick add-to-cart
- **Featured Collections**: Promotional banners for seasonal collections
- **Newsletter Signup**: Email subscription form
- **Social Links**: Footer with social media connections
- **Mobile Optimized**: Fully responsive design for all devices
- **Dark/Light Elements**: Modern design mixing dark and light themes

## 🛠 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: React
- **Package Manager**: npm

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:3000`

## 📁 Project Structure

```
benjy-ecommerce/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles & Tailwind directives
├── components/
│   ├── Navigation.tsx      # Header navigation
│   ├── Hero.tsx            # Hero section
│   ├── Featured.tsx        # Featured collections
│   ├── ProductCard.tsx     # Individual product card
│   ├── ProductGrid.tsx     # Product listing with filters
│   └── Footer.tsx          # Footer section
├── lib/
│   ├── types.ts            # TypeScript types
│   └── products.ts         # Sample product data
├── public/                 # Static assets
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## 🎨 Design Highlights

### Color Scheme
- **Primary Black**: `#1a1a1a` - Main text and backgrounds
- **Accent Color**: `#ff6b35` - CTAs and highlights
- **Light Gray**: `#f5f5f5` - Secondary backgrounds
- **White**: `#ffffff` - Primary background

### Components

1. **Navigation**: Sticky header with desktop and mobile menus
2. **Hero**: Full-screen banner with gradient overlay
3. **Featured**: Grid of promotional cards
4. **Product Grid**: 4-column responsive product listing with category filters
5. **Product Cards**: Hover effects with quick add-to-cart functionality
6. **Footer**: Multi-column layout with links and newsletter

## 🚀 Customization

### Add New Products
Edit `lib/products.ts` and add items to the products array:

```typescript
{
  id: 'new-id',
  name: 'Product Name',
  category: 'Category',
  price: 99.99,
  image: 'image-url',
  rating: 4.8,
  reviews: 100,
  description: 'Product description',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: ['Black', 'White'],
}
```

### Modify Colors
Update colors in `tailwind.config.js`:

```javascript
colors: {
  'benjy-black': '#1a1a1a',
  'benjy-accent': '#ff6b35',
  // ... add more
}
```

### Update Images
Replace product images with your own by updating the `image` field or configuring Next.js image optimization in `next.config.js`.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (md)
- **Tablet**: 768px - 1024px (lg)
- **Desktop**: > 1024px

## ⚡ Performance

- Optimized images with Next.js Image component
- CSS-in-JS with Tailwind for minimal bundle size
- Lazy loading for off-screen content
- Mobile-first responsive design

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📝 Future Enhancements

- [ ] Cart functionality with localStorage persistence
- [ ] Product detail pages
- [ ] User authentication
- [ ] Payment integration (Stripe/PayPal)
- [ ] Order management system
- [ ] Admin dashboard
- [ ] Search and advanced filtering
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Inventory management

## 📄 License

This project is created for demonstration purposes. 

## 🤝 Support

For questions or issues, please contact the development team.

---

**BENJY** - Elevate Your Style
