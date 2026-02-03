'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ServiceFilterProps {
  onFilterChange: (services: string[]) => void;
}

const ServiceFilter = ({ onFilterChange }: ServiceFilterProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const services = [
    { id: 'freight', name: 'Freight Forwarding', icon: 'TruckIcon' },
    { id: 'warehousing', name: 'Warehousing', icon: 'BuildingStorefrontIcon' },
    { id: 'customs', name: 'Customs Brokerage', icon: 'DocumentCheckIcon' },
    { id: 'lastmile', name: 'Last-Mile Delivery', icon: 'MapPinIcon' },
    { id: 'project', name: 'Project Cargo', icon: 'CubeIcon' },
    { id: 'crossborder', name: 'Cross-Border Logistics', icon: 'GlobeAltIcon' }
  ];

  const handleServiceToggle = (serviceId: string) => {
    if (!isHydrated) return;
    
    const updatedServices = selectedServices.includes(serviceId)
      ? selectedServices.filter((id) => id !== serviceId)
      : [...selectedServices, serviceId];
    
    setSelectedServices(updatedServices);
    onFilterChange(updatedServices);
  };

  const handleClearAll = () => {
    if (!isHydrated) return;
    setSelectedServices([]);
    onFilterChange([]);
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg p-6 border border-border">
        <div className="animate-pulse space-y-3">
          <div className="h-6 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 bg-muted rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-bold text-primary">Filter by Service</h3>
        {selectedServices.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-sm text-accent hover:text-accent/80 font-medium transition-colors duration-200"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((service) => {
          const isSelected = selectedServices.includes(service.id);
          return (
            <button
              key={service.id}
              onClick={() => handleServiceToggle(service.id)}
              className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-300 ${
                isSelected
                  ? 'bg-secondary/10 border-secondary text-secondary' :'bg-muted/50 border-border text-muted-foreground hover:border-secondary/50 hover:bg-muted'
              }`}
            >
              <Icon name={service.icon as any} size={20} />
              <span className="text-sm font-medium">{service.name}</span>
              {isSelected && (
                <Icon name="CheckCircleIcon" size={18} className="ml-auto" />
              )}
            </button>
          );
        })}
      </div>

      {selectedServices.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing regions with <span className="font-semibold text-primary">{selectedServices.length}</span> selected service{selectedServices.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
};

export default ServiceFilter;