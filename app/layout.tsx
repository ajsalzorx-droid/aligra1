import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import './globals.css';
import './floating-order.css';
import './product-enquiry.css';
import './logo-align.css';
import './scroll-motion.css';
import './loader-motion.css';
import './tablet-layout.css';
import './mobile-type.css';
import { brand } from '@/lib/brand';

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.tagline}`,
  description: 'Thoughtfully curated gifts, luxury hampers and personalized surprises. Made with love in the UAE.',
  openGraph: { title: `${brand.name} — Beautiful Feelings`, description: 'Thoughtfully curated gifts for the moments that matter.', images: ['/images/WhatsApp Image 2026-12-11 at 6.11.08 PM (1).jpeg'], type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
