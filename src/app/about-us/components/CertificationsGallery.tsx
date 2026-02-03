'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Certification {
  id: number;
  name: string;
  issuer: string;
  year: string;
  description: string;
  verificationUrl: string;
  category: string;
  icon: string;
  badge: string;
  alt: string;
}

interface CertificationsGalleryProps {
  className?: string;
}

const CertificationsGallery = ({ className = '' }: CertificationsGalleryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const certifications: Certification[] = [
  {
    id: 1,
    name: 'ISO 9001:2015',
    issuer: 'International Organization for Standardization',
    year: '2023',
    description: 'Quality Management Systems certification demonstrating our commitment to consistent quality and customer satisfaction.',
    verificationUrl: 'https://iso.org/verify/9001',
    category: 'Quality',
    icon: 'CheckBadgeIcon',
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_13cb60122-1764646558400.png",
    alt: 'ISO 9001 quality management certification badge with blue and white design'
  },
  {
    id: 2,
    name: 'C-TPAT Certified',
    issuer: 'U.S. Customs and Border Protection',
    year: '2022',
    description: 'Customs-Trade Partnership Against Terrorism certification ensuring secure supply chain practices.',
    verificationUrl: 'https://cbp.gov/ctpat/verify',
    category: 'Security',
    icon: 'ShieldCheckIcon',
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_1a1735417-1769727977088.png",
    alt: 'C-TPAT security certification badge with American flag colors'
  },
  {
    id: 3,
    name: 'DOT Compliance',
    issuer: 'U.S. Department of Transportation',
    year: '2024',
    description: 'Full compliance with federal transportation regulations and safety standards.',
    verificationUrl: 'https://dot.gov/verify',
    category: 'Safety',
    icon: 'TruckIcon',
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_157a4bcc8-1768073038982.png",
    alt: 'DOT compliance certification badge with transportation department seal'
  },
  {
    id: 4,
    name: 'SmartWay Partner',
    issuer: 'Environmental Protection Agency',
    year: '2023',
    description: 'EPA recognition for environmental excellence and sustainable freight transportation practices.',
    verificationUrl: 'https://epa.gov/smartway/verify',
    category: 'Sustainability',
    icon: 'SparklesIcon',
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_1c9366b39-1765092619449.png",
    alt: 'EPA SmartWay partner badge with green environmental certification design'
  },
  {
    id: 5,
    name: 'OSHA Safety Excellence',
    issuer: 'Occupational Safety and Health Administration',
    year: '2024',
    description: 'Recognition for outstanding workplace safety programs and zero-incident record.',
    verificationUrl: 'https://osha.gov/verify',
    category: 'Safety',
    icon: 'ShieldExclamationIcon',
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab2dfa4a-1765250073561.png",
    alt: 'OSHA safety excellence award badge with workplace safety symbols'
  },
  {
    id: 6,
    name: 'IATA Cargo Agent',
    issuer: 'International Air Transport Association',
    year: '2023',
    description: 'Authorized air cargo handling certification for international freight operations.',
    verificationUrl: 'https://iata.org/verify',
    category: 'Operations',
    icon: 'PaperAirplaneIcon',
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_1f81c7c66-1764845018152.png",
    alt: 'IATA cargo agent certification badge with aviation industry symbols'
  }];


  const categories = ['All', 'Quality', 'Security', 'Safety', 'Sustainability', 'Operations'];

  const filteredCertifications = selectedCategory === 'All' ?
  certifications :
  certifications.filter((cert) => cert.category === selectedCategory);

  return (
    <section className={`py-20 lg:py-28 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-success/10 text-success text-sm font-heading font-semibold rounded-full mb-4">
            Certifications & Compliance
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
            Industry-Leading Standards
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our certifications demonstrate our unwavering commitment to quality, safety, and regulatory compliance across all operations.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) =>
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2.5 font-heading font-semibold rounded-lg transition-all duration-300 ${
            selectedCategory === category ?
            'bg-secondary text-secondary-foreground shadow-interactive' :
            'bg-card text-muted-foreground hover:bg-muted hover:text-primary'}`
            }>

              {category}
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCertifications.map((cert) =>
          <div
            key={cert.id}
            className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 group">

              <div className="relative h-48 bg-gradient-to-br from-secondary/10 to-accent/10 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <AppImage
                  src={cert.badge}
                  alt={cert.alt}
                  className="w-full h-full object-cover" />

                </div>
                <div className="relative z-10 w-24 h-24 bg-card rounded-full flex items-center justify-center shadow-elevated group-hover:scale-110 transition-transform duration-300">
                  <Icon name={cert.icon as any} size={48} className="text-secondary" />
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-bold text-primary mb-1">
                      {cert.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-heading font-semibold rounded-full">
                    {cert.year}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
                    {cert.category}
                  </span>
                  <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-sm text-secondary hover:text-secondary/80 font-heading font-semibold transition-colors duration-200">

                    <span>Verify</span>
                    <Icon name="ArrowTopRightOnSquareIcon" size={16} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-4">
                Download Our Complete Certifications Package
              </h3>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">
                Access our comprehensive certifications portfolio, compliance documentation, and facility audit reports in one convenient PDF package.
              </p>
              <button className="inline-flex items-center space-x-2 px-8 py-4 bg-cta text-cta-foreground font-heading font-semibold rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105">
                <Icon name="ArrowDownTrayIcon" size={20} />
                <span>Download Certifications (PDF)</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="CheckBadgeIcon" size={24} className="text-success" />
                </div>
                <p className="text-3xl font-heading font-bold text-primary-foreground mb-1">15+</p>
                <p className="text-sm text-primary-foreground/80">Active Certifications</p>
              </div>
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="ShieldCheckIcon" size={24} className="text-accent" />
                </div>
                <p className="text-3xl font-heading font-bold text-primary-foreground mb-1">100%</p>
                <p className="text-sm text-primary-foreground/80">Compliance Rate</p>
              </div>
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="TrophyIcon" size={24} className="text-secondary" />
                </div>
                <p className="text-3xl font-heading font-bold text-primary-foreground mb-1">8</p>
                <p className="text-sm text-primary-foreground/80">Industry Awards</p>
              </div>
              <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="SparklesIcon" size={24} className="text-success" />
                </div>
                <p className="text-3xl font-heading font-bold text-primary-foreground mb-1">20+</p>
                <p className="text-sm text-primary-foreground/80">Years Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default CertificationsGallery;