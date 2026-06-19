# BENJY Design System

## 🎨 Color Palette

### Primary Colors
- **Benjy Black**: `#1a1a1a` - Main text, backgrounds, primary elements
- **Benjy White**: `#ffffff` - Page background, text on dark backgrounds
- **Benjy Gray**: `#f5f5f5` - Secondary backgrounds, subtle elements

### Accent Color
- **Benjy Accent (Orange)**: `#ff6b35` - CTAs, highlights, hover states

### Secondary Colors
```
Gray Scale:
- Light Gray: #f5f5f5
- Medium Gray: #808080
- Dark Gray: #1a1a1a
```

## 📐 Typography

### Font Family
- Primary: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`
- Alternative: Inter, System-ui

### Font Sizes & Weights
```
H1: 48px - 112px (Bold) - Page titles
H2: 36px - 48px (Bold) - Section headers
H3: 24px - 36px (Semibold) - Subsection headers
H4: 18px - 24px (Semibold) - Card titles
Body: 16px (Regular) - Body text
Small: 14px (Regular) - Secondary text
```

## 🎯 Component Styles

### Buttons

**Primary Button**
```css
px-6 py-3 bg-benjy-black text-white rounded-full font-semibold 
hover:opacity-80 transition-opacity
```

**Secondary Button**
```css
px-6 py-3 border-2 border-benjy-black text-benjy-black rounded-full 
font-semibold hover:bg-benjy-black hover:text-white transition-all
```

**Accent Button**
```css
px-6 py-3 bg-benjy-accent text-white rounded-full font-bold 
hover:opacity-90 transition-opacity
```

### Cards
- Border Radius: 8px - 16px
- Shadow: Subtle on hover
- Hover: Scale up, change color

### Navigation
- Height: 64px
- Sticky positioning
- Mobile hamburger menu at 768px breakpoint

## 📱 Responsive Breakpoints

```
Mobile:  < 768px (sm)
Tablet:  768px - 1024px (md, lg)
Desktop: > 1024px
```

## 🎬 Animations & Transitions

### Hover Effects
- Scale: `transform scale-105`
- Opacity: `opacity-80` to `opacity-100`
- Duration: `duration-300` - 500ms

### Page Transitions
- Smooth scroll: `scroll-behavior: smooth`
- Link hover: `transition-colors`
- Button hover: `transition-opacity`

## 🏗️ Layout Grid

### Container Widths
```
- Mobile: full width with padding
- Tablet: 768px
- Desktop: 1280px (max-w-7xl)
- Padding: 16px - 32px
```

### Spacing Scale
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
```

## 📋 Component Usage Examples

### Product Card
```typescript
<ProductCard product={product} onAddToCart={handleAddToCart} />
```

### Button Styles
```html
<button className="btn-primary">Primary</button>
<button className="btn-secondary">Secondary</button>
<button className="px-6 py-3 bg-benjy-accent text-white rounded-full">Accent</button>
```

### Container
```html
<div className="container-custom">Content here</div>
```

## 🎨 Design Inspiration

This design system is inspired by modern fashion e-commerce brands like:
- Nike: Clean, bold typography and navigation
- Adidas: Minimalist approach with accent colors
- Minimal tech brands: Modern, spacious layouts

## 🔄 Customization Tips

1. **Change Accent Color**: Edit `tailwind.config.js` theme colors
2. **Modify Font**: Import custom fonts in `app/layout.tsx`
3. **Adjust Spacing**: Update Tailwind spacing scale
4. **Add New Colors**: Extend theme in `tailwind.config.js`

## 📐 Grid System

### Product Grid
```
Mobile:  1 column
Tablet:  2 columns
Desktop: 4 columns
Gap:     32px
```

### Featured Grid
```
Mobile:  1 column
Tablet:  2 columns
Desktop: 3 columns
```

---

For more details, see `tailwind.config.js` and `app/globals.css`
