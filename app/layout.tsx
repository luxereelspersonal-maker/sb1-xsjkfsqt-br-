import './globals.css';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });

export const metadata: Metadata = {
  metadataBase: new URL('https://brainpowerai.site'),
  title: 'BrainPower - AI Web Agency for Local Business Growth',
  description: 'Websites that think. Leads that convert. BrainPower builds highly reachable landing pages, local SEO, and automated appointment booking for local businesses.',
  keywords: ['AI Web Agency', 'Local SEO', 'Landing Pages', 'Lead Generation', 'Appointment Booking'],
  icons: {
    icon: '/Favicon.png',
  },
  openGraph: {
    title: 'BrainPower - Websites that Think. Leads that Convert.',
    description: 'AI-powered web solutions for local business growth',
    type: 'website',
    url: 'https://brainpowerai.site',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'BrainPower - AI Web Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BrainPower - Websites that Think. Leads that Convert.',
    description: 'AI-powered web solutions for local business growth',
    images: ['https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} ${spaceGrotesk.variable} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
