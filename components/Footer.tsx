'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-benjy-black text-white py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">BENJY</h3>
            <p className="text-gray-400">
              Premium athletic and lifestyle clothing for those who demand excellence.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold mb-4">SHOP</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">Men</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Women</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Kids</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">SUPPORT</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping Info</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-4">NEWSLETTER</h4>
            <p className="text-gray-400 mb-4">
              Subscribe for exclusive offers and updates
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-gray-900 rounded-lg text-white placeholder-gray-500 mb-2 border border-gray-800 focus:outline-none focus:border-benjy-accent"
            />
            <button className="w-full bg-benjy-accent px-4 py-2 rounded-lg font-bold hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-gray-900 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex gap-6 mb-4 md:mb-0">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Facebook
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Instagram
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                Twitter
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                YouTube
              </Link>
            </div>
            <div className="flex gap-6 text-gray-400 text-sm">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            © 2024 BENJY - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
