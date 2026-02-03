import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ContactHero from './components/ContactHero';
import EmergencyContact from './components/EmergencyContact';
import ContactMethods from './components/ContactMethods';
import OfficeLocations from './components/OfficeLocations';
import ContactFormSection from './components/ContactFormSection';
import SocialMediaSection from './components/SocialMediaSection';
import FAQSection from './components/FAQSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Contact Hub - PrecisionLogistics',
  description: 'Connect with Precision Logistics through multiple channels including phone, email, live chat, and social media. Get instant quotes, schedule consultations, or reach our 24/7 emergency support team.',
};

export default function ContactHubPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <ContactHero />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <EmergencyContact />
        </div>
        
        <ContactMethods />
        <OfficeLocations />
        <ContactFormSection />
        <SocialMediaSection />
        <FAQSection />
        <NewsletterSection />
      </main>
      
      <Footer />
    </div>
  );
}