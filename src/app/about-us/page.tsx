import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import CompanyStory from './components/CompanyStory';
import LeadershipTeam from './components/LeadershipTeam';
import CertificationsGallery from './components/CertificationsGallery';
import FacilityTour from './components/FacilityTour';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'About Us - Precision Logistics',
  description: 'Learn about Precision Logistics\' 20+ year journey of excellence in supply chain management. Meet our leadership team, explore our state-of-the-art facilities, and discover why industry leaders trust us with their logistics needs.',
};

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <HeroSection />
        <CompanyStory />
        <LeadershipTeam />
        <CertificationsGallery />
        <FacilityTour />
        <TestimonialsSection />
        <CTASection />
        <Footer />
      </div>
    </main>
  );
}