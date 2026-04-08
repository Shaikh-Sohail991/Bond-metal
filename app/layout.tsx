import type { Metadata } from 'next';
import '../styles/globals.css';
import './globals.css';
import GSAPPageTransition from '@/components/ui/GSAPPageTransition';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import FloatingCTA from '@/components/FloatingCTA/FloatingCTA';

export const metadata: Metadata = {
  title: 'Bondmetal - Metal Fabrication & Facade Cladding in Dubai UAE',
  description: 'Bondmetal is a leading specialist in facade cladding and metal fabrication in Dubai. We provide customized solutions for ACP cladding, aluminium cladding, and stainless steel works.',
  keywords: 'metal fabrication, ACP cladding, aluminium cladding, stainless steel cladding, Dubai, UAE, Bondmetal',
  openGraph: {
    title: 'Bondmetal - Metal Fabrication & Facade Cladding in Dubai UAE',
    description: 'Leading specialist in facade cladding and metal fabrication in Dubai. Specialized in ACP cladding and customized metal solutions.',
    type: 'website',
    locale: 'en_AE',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ overflowX: 'hidden' }}>
        <Navbar />
        <main>
          <GSAPPageTransition>{children}</GSAPPageTransition>
        </main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
