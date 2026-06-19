import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BENJY - Premium Clothing Brand',
  description: 'Discover our collection of premium athletic and lifestyle clothing',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-benjy-black font-sans">
        {children}
      </body>
    </html>
  );
}
