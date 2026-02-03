import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  className?: string;
}

const CTASection = ({ className = '' }: CTASectionProps) => {
  return (
    <section className={`py-20 lg:py-28 bg-gradient-to-br from-primary via-primary to-secondary ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/20 rounded-full mb-6">
            <Icon name="SparklesIcon" size={20} className="text-accent" />
            <span className="text-accent text-sm font-heading font-semibold">Ready to Get Started?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
            Experience the Precision Logistics Difference
          </h2>

          <p className="text-lg text-primary-foreground/80 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join hundreds of businesses that trust us with their supply chain operations. Let's discuss how we can optimize your logistics and drive your business forward.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="/contact-hub"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-cta text-cta-foreground font-heading font-semibold rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105"
            >
              <Icon name="ChatBubbleLeftRightIcon" size={20} />
              <span>Request a Consultation</span>
            </a>
            <a
              href="/services-overview"
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-card text-primary font-heading font-semibold rounded-lg hover:bg-muted transition-all duration-300"
            >
              <Icon name="CubeIcon" size={20} />
              <span>Explore Our Services</span>
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6">
              <Icon name="ClockIcon" size={32} className="text-accent mx-auto mb-3" />
              <p className="text-2xl font-heading font-bold text-primary-foreground mb-1">24/7</p>
              <p className="text-sm text-primary-foreground/80">Customer Support</p>
            </div>

            <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6">
              <Icon name="TruckIcon" size={32} className="text-accent mx-auto mb-3" />
              <p className="text-2xl font-heading font-bold text-primary-foreground mb-1">99.8%</p>
              <p className="text-sm text-primary-foreground/80">On-Time Delivery</p>
            </div>

            <div className="bg-card/10 backdrop-blur-sm rounded-lg p-6">
              <Icon name="GlobeAltIcon" size={32} className="text-accent mx-auto mb-3" />
              <p className="text-2xl font-heading font-bold text-primary-foreground mb-1">25+</p>
              <p className="text-sm text-primary-foreground/80">Countries Served</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;