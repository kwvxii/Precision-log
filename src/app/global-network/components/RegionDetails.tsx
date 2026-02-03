'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Region {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  coverage: string[];
  partners: number;
  capacity: 'high' | 'medium' | 'low';
  services: string[];
}

interface RegionDetailsProps {
  region: Region | null;
}

const RegionDetails = ({ region }: RegionDetailsProps) => {
  if (!region) {
    return (
      <div className="bg-card rounded-lg p-8 border border-border text-center">
        <Icon name="CursorArrowRaysIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-heading font-semibold text-primary mb-2">Select a Region</h3>
        <p className="text-muted-foreground">Click on any region on the map to view detailed partnership information and capabilities.</p>
      </div>
    );
  }

  const getCapacityBadge = (capacity: string) => {
    const styles = {
      high: 'bg-success/10 text-success border-success/20',
      medium: 'bg-warning/10 text-warning border-warning/20',
      low: 'bg-error/10 text-error border-error/20'
    };
    return styles[capacity as keyof typeof styles] || styles.high;
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-2xl font-heading font-bold text-primary mb-2">{region.name}</h3>
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getCapacityBadge(region.capacity)}`}>
              {region.capacity.charAt(0).toUpperCase() + region.capacity.slice(1)} Capacity
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
              {region.partners} Partners
            </span>
          </div>
        </div>
        <Icon name="MapPinIcon" size={32} className="text-accent" />
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-heading font-semibold text-primary mb-3 flex items-center">
            <Icon name="GlobeAltIcon" size={18} className="mr-2 text-secondary" />
            Geographic Coverage
          </h4>
          <div className="flex flex-wrap gap-2">
            {region.coverage.map((country) => (
              <span
                key={country}
                className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md text-sm font-medium"
              >
                {country}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-heading font-semibold text-primary mb-3 flex items-center">
            <Icon name="CubeIcon" size={18} className="mr-2 text-secondary" />
            Available Services
          </h4>
          <div className="space-y-2">
            {region.services.map((service) => (
              <div key={service} className="flex items-center space-x-2">
                <Icon name="CheckCircleIcon" size={18} className="text-success" />
                <span className="text-sm text-foreground">{service}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <button className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg font-heading font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-interactive flex items-center justify-center space-x-2">
            <Icon name="ChatBubbleLeftRightIcon" size={20} />
            <span>Inquire About Partnership</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegionDetails;