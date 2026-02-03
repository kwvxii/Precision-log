import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ContactHeroProps {
  className?: string;
}

const ContactHero = ({ className = '' }: ContactHeroProps) => {
  return (
    <section className={`relative bg-gradient-to-br from-primary via-primary to-secondary py-20 lg:py-28 overflow-hidden ${className}`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-2xl mb-6">
            <Icon name="ChatBubbleLeftRightIcon" size={32} className="text-accent" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6 leading-tight">
            Let's Connect & Build Your Supply Chain Solution
          </h1>
          
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Multiple ways to reach our team of logistics experts. Whether you need an instant quote, emergency support, or strategic partnership consultation, we're here 24/7 to keep your supply chain moving.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center space-x-2 text-primary-foreground/80">
              <Icon name="ClockIcon" size={20} />
              <span className="text-sm font-medium">24/7 Support Available</span>
            </div>
            <div className="flex items-center space-x-2 text-primary-foreground/80">
              <Icon name="PhoneIcon" size={20} />
              <span className="text-sm font-medium">Average Response: &lt;15 Minutes</span>
            </div>
            <div className="flex items-center space-x-2 text-primary-foreground/80">
              <Icon name="GlobeAltIcon" size={20} />
              <span className="text-sm font-medium">Global Network Access</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;