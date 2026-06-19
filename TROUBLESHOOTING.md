# Troubleshooting & FAQ

## ❌ Common Issues & Solutions

### Issue: `npm: command not found`

**Solution**: Node.js is not installed or not in PATH
1. Download Node.js from https://nodejs.org/
2. Install the LTS version
3. Restart your terminal and VS Code
4. Run `npm install` again

### Issue: `Cannot find module 'next'`

**Solution**: Dependencies not installed
```bash
npm install
```

### Issue: Port 3000 already in use

**Solution**: Either:
1. Kill the process using port 3000:
   ```bash
   npx kill-port 3000
   ```
2. Or run on a different port:
   ```bash
   npm run dev -- -p 3001
   ```

### Issue: Images not loading

**Solution**: 
- Check that image URLs are valid
- For local images, add them to `/public` folder
- Update `next.config.js` image domains if needed

### Issue: Styles not applying

**Solution**:
1. Rebuild the project:
   ```bash
   npm run build
   ```
2. Clear Next.js cache:
   ```bash
   rm -r .next
   npm run dev
   ```

## 📋 FAQ

**Q: How do I add more products?**
A: Edit `lib/products.ts` and add new items to the products array

**Q: How do I change colors?**
A: Edit `tailwind.config.js` and modify the theme colors

**Q: How do I add a shopping cart?**
A: Implement state management using Context API or Redux, then integrate with cart component

**Q: Can I deploy this?**
A: Yes! Deploy to Vercel (recommended for Next.js):
```bash
npm install -g vercel
vercel
```

**Q: How do I add authentication?**
A: Use NextAuth.js or Firebase for user authentication

**Q: How do I accept payments?**
A: Integrate Stripe, PayPal, or another payment processor

## 🔗 Useful Commands

```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Clear Next.js cache
rm -r .next

# Update dependencies
npm update
```

## 📞 Getting Help

1. Check the README.md file
2. Visit Next.js documentation: https://nextjs.org/docs
3. Check Tailwind CSS docs: https://tailwindcss.com
4. Search Stack Overflow for similar issues

---

**Still stuck?** Make sure you have Node.js 16+ installed!
