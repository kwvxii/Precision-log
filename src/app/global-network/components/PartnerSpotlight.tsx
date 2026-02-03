'use client';

import React, { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Partner {
  id: number;
  name: string;
  region: string;
  logo: string;
  alt: string;
  specialization: string;
  yearsPartnership: number;
  capabilities: string[];
  certifications: string[];
}

const PartnerSpotlight = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const partners: Partner[] = [
  {
    id: 1,
    name: 'TransGlobal Logistics',
    region: 'North America',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_106413541-1767351745870.png",
    alt: 'Modern blue and white logistics company logo with globe icon',
    specialization: 'Cross-Border Freight',
    yearsPartnership: 8,
    capabilities: ['Temperature-Controlled Transport', 'Hazmat Certified', 'Real-Time Tracking'],
    certifications: ['ISO 9001', 'C-TPAT', 'DOT Certified']
  },
  {
    id: 2,
    name: 'EuroShip Solutions',
    region: 'Europe',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1601b12eb-1769727976664.png",
    alt: 'Professional green and gold European shipping company emblem',
    specialization: 'Customs Brokerage',
    yearsPartnership: 12,
    capabilities: ['EU Customs Expertise', 'Multi-Modal Transport', 'Warehousing'],
    certifications: ['AEO Certified', 'ISO 14001', 'IATA Approved']
  },
  {
    id: 3,
    name: 'Pacific Cargo Alliance',
    region: 'Asia Pacific',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_191bdd395-1769727975175.png",
    alt: 'Bold red and black Asian logistics network logo with shipping container design',
    specialization: 'Manufacturing Logistics',
    yearsPartnership: 15,
    capabilities: ['Factory Direct Pickup', 'Quality Inspection', 'Consolidation Services'],
    certifications: ['ISO 9001', 'CTPAT', 'TAPA FSR']
  },
  {
    id: 4,
    name: 'LatAm Express Network',
    region: 'South America',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1e926e558-1769727978143.png",
    alt: 'Vibrant orange and yellow Latin American freight company logo',
    specialization: 'Regional Distribution',
    yearsPartnership: 6,
    capabilities: ['Last-Mile Delivery', 'Port Services', 'Documentation Support'],
    certifications: ['ISO 9001', 'OEA Certified']
  }];


  const handlePrevious = () => {
    if (!isHydrated) return;
    setCurrentIndex((prev) => prev === 0 ? partners.length - 1 : prev - 1);
  };

  const handleNext = () => {
    if (!isHydrated) return;
    setCurrentIndex((prev) => prev === partners.length - 1 ? 0 : prev + 1);
  };

  const currentPartner = partners[currentIndex];

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="animate-pulse space-y-4">
          <div className="h-32 bg-muted rounded-lg" />
          <div className="h-6 bg-muted rounded w-3/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
      </div>);

  }

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-heading font-bold text-primary">Partner Spotlight</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePrevious}
            className="p-2 rounded-lg bg-muted hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            aria-label="Previous partner">

            <Icon name="ChevronLeftIcon" size={20} />
          </button>
          <button
            onClick={handleNext}
            className="p-2 rounded-lg bg-muted hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
            aria-label="Next partner">

            <Icon name="ChevronRightIcon" size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0 border border-border">
            <AppImage
              src={currentPartner.logo}
              alt={currentPartner.alt}
              className="w-full h-full object-cover" />

          </div>
          <div className="flex-1">
            <h4 className="text-lg font-heading font-bold text-primary mb-1">{currentPartner.name}</h4>
            <p className="text-sm text-muted-foreground mb-2">{currentPartner.region}</p>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
              {currentPartner.specialization}
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="ClockIcon" size={18} className="text-secondary" />
          <span>{currentPartner.yearsPartnership} years of partnership</span>
        </div>

        <div>
          <h5 className="text-sm font-heading font-semibold text-primary mb-3">Key Capabilities</h5>
          <div className="space-y-2">
            {currentPartner.capabilities.map((capability) =>
            <div key={capability} className="flex items-center space-x-2">
                <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0" />
                <span className="text-sm text-foreground">{capability}</span>
              </div>
            )}
          </div>
        </div>

        <div>
          <h5 className="text-sm font-heading font-semibold text-primary mb-3">Certifications</h5>
          <div className="flex flex-wrap gap-2">
            {currentPartner.certifications.map((cert) =>
            <span
              key={cert}
              className="px-3 py-1.5 bg-success/10 text-success rounded-md text-xs font-medium border border-success/20">

                {cert}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center space-x-2 pt-4">
          {partners.map((_, index) =>
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
            index === currentIndex ? 'bg-accent w-8' : 'bg-muted hover:bg-secondary'}`
            }
            aria-label={`Go to partner ${index + 1}`} />

          )}
        </div>
      </div>
    </div>);

};

export default PartnerSpotlight;