import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import ServiceSelector from './components/ServiceSelector';
import TrustIndicators from './components/TrustIndicators';
import QuoteCalculator from './components/QuoteCalculator';
import SuccessStories from './components/SuccessStories';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Homepage - Precision Logistics',
  description: 'Your trusted partner for global logistics excellence. Comprehensive freight forwarding, supply chain management, and warehousing solutions with 20+ years of proven reliability.',
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16">
        <HeroSection />
        <ServiceSelector />
        <TrustIndicators />
        <QuoteCalculator />
        <SuccessStories />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}