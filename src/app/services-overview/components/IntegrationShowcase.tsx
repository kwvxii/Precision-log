'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  logo: string;
  alt: string;
  features: string[];
}

interface IntegrationShowcaseProps {
  integrations: Integration[];
}

const IntegrationShowcase = ({ integrations }: IntegrationShowcaseProps) => {
  const categories = Array.from(new Set(integrations.map(i => i.category)));

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6 lg:p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-heading font-bold text-primary mb-3">
          Technology Partnerships
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Seamlessly integrated with industry-leading platforms to provide comprehensive logistics solutions
        </p>
      </div>

      <div className="space-y-8">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="text-lg font-heading font-semibold text-primary mb-4 flex items-center space-x-2">
              <Icon name="CubeIcon" size={20} className="text-secondary" />
              <span>{category}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {integrations
                .filter(integration => integration.category === category)
                .map((integration) => (
                  <div
                    key={integration.id}
                    className="bg-muted/30 rounded-lg p-5 border border-border hover:border-secondary transition-all duration-300 hover:shadow-md group"
                  >
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="w-12 h-12 bg-card rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                        <AppImage
                          src={integration.logo}
                          alt={integration.alt}
                          className="w-8 h-8 object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-heading font-semibold text-primary mb-1 group-hover:text-secondary transition-colors duration-300">
                          {integration.name}
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {integration.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {integration.features.map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Icon name="CheckCircleIcon" size={14} className="text-success mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-text-secondary">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button className="px-6 py-3 text-sm font-heading font-semibold text-cta-foreground bg-cta rounded-md hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive inline-flex items-center space-x-2">
          <Icon name="LinkIcon" size={18} />
          <span>View API Documentation</span>
        </button>
      </div>
    </div>
  );
};

export default IntegrationShowcase;