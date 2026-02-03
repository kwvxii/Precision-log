'use client';

import React, { useState } from 'react';

import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface ServiceFeature {
  title: string;
  description: string;
}

interface PricingIndicator {
  level: 'Standard' | 'Premium' | 'Enterprise';
  description: string;
}

interface ServiceCardData {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  alt: string;
  features: ServiceFeature[];
  pricing: PricingIndicator;
  industries: string[];
  shipmentTypes: string[];
  regions: string[];
}

interface ServiceCardProps {
  service: ServiceCardData;
  onQuoteRequest: (serviceId: string) => void;
}

const ServiceCard = ({ service, onQuoteRequest }: ServiceCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getPricingColor = (level: string) => {
    switch (level) {
      case 'Standard':
        return 'text-success bg-success/10';
      case 'Premium':
        return 'text-secondary bg-secondary/10';
      case 'Enterprise':
        return 'text-accent bg-accent/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden transition-all duration-300 hover:shadow-elevated">
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={service.image}
          alt={service.alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-card/95 backdrop-blur-sm rounded-full p-3 shadow-md">
          <Icon name={service.icon as any} size={24} className="text-primary" />
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-heading font-bold text-primary">{service.title}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPricingColor(service.pricing.level)}`}>
            {service.pricing.level}
          </span>
        </div>

        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {service.shortDescription}
        </p>

        {isExpanded && (
          <div className="space-y-4 mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <p className="text-text-secondary text-sm leading-relaxed">
              {service.fullDescription}
            </p>

            <div>
              <h4 className="text-sm font-heading font-semibold text-primary mb-2">Key Features:</h4>
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="CheckCircleIcon" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm font-medium text-primary">{feature.title}</span>
                      <p className="text-xs text-muted-foreground">{feature.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-heading font-semibold text-primary mb-2">Pricing Details:</h4>
              <p className="text-xs text-muted-foreground">{service.pricing.description}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {service.industries.slice(0, 3).map((industry, index) => (
            <span key={index} className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
              {industry}
            </span>
          ))}
          {service.industries.length > 3 && (
            <span className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
              +{service.industries.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1 px-4 py-2.5 text-sm font-heading font-semibold text-secondary border-2 border-secondary rounded-md hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
          >
            {isExpanded ? 'Show Less' : 'Learn More'}
          </button>
          <button
            onClick={() => onQuoteRequest(service.id)}
            className="flex-1 px-4 py-2.5 text-sm font-heading font-semibold text-cta-foreground bg-cta rounded-md hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive"
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;