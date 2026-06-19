<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## BENJY E-Commerce Project - Copilot Instructions

This is a modern e-commerce website for BENJY, a premium clothing brand using Next.js, TypeScript, and Tailwind CSS.

### Project Overview
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Component Library**: React

### Key Files and Folders
- `app/` - Next.js app directory with layouts and pages
- `components/` - Reusable React components
- `lib/` - Utilities, types, and product data
- `public/` - Static assets

### Styling Guidelines
- Use Tailwind CSS utility classes
- Custom colors defined in `tailwind.config.js`
- Mobile-first responsive design approach
- Use `container-custom` class for consistent max-width containers

### Component Conventions
- All interactive components use `'use client'` directive
- Props are TypeScript typed
- Components located in `/components` directory
- Page components in `/app` directory

### Product Data
- Product data located in `lib/products.ts`
- Types defined in `lib/types.ts`
- Add new products to the `products` array

### Development Tips
1. Run `npm install` first if dependencies aren't installed
2. Use `npm run dev` to start the development server
3. Access the site at `http://localhost:3000`
4. Hot reload is enabled for fast development

### Future Development Areas
- Cart functionality with state management
- Product detail pages with dynamic routing
- User authentication system
- Payment processing integration
- Admin dashboard for product management
- Search and filtering features
