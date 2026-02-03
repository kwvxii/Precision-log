import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  className?: string;
}

const CTASection = ({ className = '' }: CTASectionProps) => {
  return (
    <section className={`py-16 lg:py-24 bg-primary ${className}`}>
      <div className="w-full px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-5xl font-heading font-bold text-primary-foreground">
                Ready to Optimize Your Supply Chain?
              </h2>
              <p className="text-lg lg:text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Partner with Precision Logistics for reliable, transparent, and efficient logistics solutions that drive your business forward.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-hub"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-heading font-semibold text-cta-foreground bg-cta rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105"
              >
                Get Your Free Quote
                <Icon name="ArrowRightIcon" size={20} className="ml-2" />
              </Link>
              <Link
                href="/services-overview"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-heading font-semibold text-primary-foreground border-2 border-primary-foreground rounded-lg hover:bg-primary-foreground hover:text-primary transition-all duration-300"
              >
                Explore Our Services
                <Icon name="CubeIcon" size={20} className="ml-2" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto pt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="PhoneIcon" size={24} className="text-primary-foreground" />
                </div>
                <h4 className="font-heading font-semibold text-primary-foreground mb-1">
                  24/7 Support
                </h4>
                <p className="text-sm text-primary-foreground/80">
                  Round-the-clock assistance for your logistics needs
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="ClockIcon" size={24} className="text-primary-foreground" />
                </div>
                <h4 className="font-heading font-semibold text-primary-foreground mb-1">
                  Fast Response
                </h4>
                <p className="text-sm text-primary-foreground/80">
                  Get quotes and answers within 2 business hours
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="ShieldCheckIcon" size={24} className="text-primary-foreground" />
                </div>
                <h4 className="font-heading font-semibold text-primary-foreground mb-1">
                  Trusted Partner
                </h4>
                <p className="text-sm text-primary-foreground/80">
                  20+ years of proven logistics excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;