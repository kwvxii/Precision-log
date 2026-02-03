'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 5000);

    return () => clearInterval(interval);
  }, [isHydrated]);

  const slides = [
    {
      title: "Precision in Every Shipment",
      subtitle: "Your trusted partner for global logistics excellence",
      cta: "Get Instant Quote",
      ctaLink: "/contact-hub"
    },
    {
      title: "Your Supply Chain, Simplified",
      subtitle: "20+ years of reliable partnerships and on-time delivery",
      cta: "Explore Services",
      ctaLink: "/services-overview"
    },
    {
      title: "Global Network, Local Expertise",
      subtitle: "Comprehensive logistics solutions tailored to your business",
      cta: "View Our Network",
      ctaLink: "/global-network"
    }
  ];

  return (
    <section className={`relative bg-primary overflow-hidden ${className}`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative w-full px-4 lg:px-8 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight">
                  {slides[activeSlide].title}
                </h1>
                <p className="text-lg lg:text-xl text-primary-foreground/90 leading-relaxed">
                  {slides[activeSlide].subtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={slides[activeSlide].ctaLink}
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-heading font-semibold text-cta-foreground bg-cta rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105"
                >
                  {slides[activeSlide].cta}
                  <Icon name="ArrowRightIcon" size={20} className="ml-2" />
                </Link>
                <Link
                  href="/client-portal"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-heading font-semibold text-primary-foreground border-2 border-primary-foreground rounded-lg hover:bg-primary-foreground hover:text-primary transition-all duration-300"
                >
                  Track Shipment
                  <Icon name="MagnifyingGlassIcon" size={20} className="ml-2" />
                </Link>
              </div>

              <div className="flex items-center gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => isHydrated && setActiveSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === index ? 'w-8 bg-accent' : 'w-2 bg-primary-foreground/30'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative w-full h-96">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="50" y="150" width="120" height="100" fill="#4A90E2" rx="8" opacity="0.9">
                    <animate attributeName="y" values="150;140;150" dur="3s" repeatCount="indefinite" />
                  </rect>
                  <rect x="230" y="180" width="120" height="100" fill="#F57C00" rx="8" opacity="0.9">
                    <animate attributeName="y" values="180;170;180" dur="3s" begin="0.5s" repeatCount="indefinite" />
                  </rect>
                  <rect x="140" y="80" width="120" height="100" fill="#0A2A4A" rx="8" opacity="0.9">
                    <animate attributeName="y" values="80;70;80" dur="3s" begin="1s" repeatCount="indefinite" />
                  </rect>
                  <path d="M110 200 L200 130" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="5,5" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                  </path>
                  <path d="M260 230 L200 180" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="5,5" opacity="0.5">
                    <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
                  </path>
                  <circle cx="110" cy="200" r="8" fill="#F57C00">
                    <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="290" cy="230" r="8" fill="#4A90E2">
                    <animate attributeName="r" values="8;12;8" dur="2s" begin="0.5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="200" cy="130" r="8" fill="#FFFFFF">
                    <animate attributeName="r" values="8;12;8" dur="2s" begin="1s" repeatCount="indefinite" />
                  </circle>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;