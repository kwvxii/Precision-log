'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOption {
  value: string;
  label: string;
  count: number;
}

interface ServiceFiltersProps {
  industries: FilterOption[];
  shipmentTypes: FilterOption[];
  regions: FilterOption[];
  selectedIndustry: string;
  selectedShipmentType: string;
  selectedRegion: string;
  onIndustryChange: (value: string) => void;
  onShipmentTypeChange: (value: string) => void;
  onRegionChange: (value: string) => void;
  onClearFilters: () => void;
}

const ServiceFilters = ({
  industries,
  shipmentTypes,
  regions,
  selectedIndustry,
  selectedShipmentType,
  selectedRegion,
  onIndustryChange,
  onShipmentTypeChange,
  onRegionChange,
  onClearFilters,
}: ServiceFiltersProps) => {
  const hasActiveFilters = selectedIndustry !== 'all' || selectedShipmentType !== 'all' || selectedRegion !== 'all';

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-bold text-primary flex items-center space-x-2">
          <Icon name="FunnelIcon" size={20} />
          <span>Filter Services</span>
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-accent hover:text-accent/80 font-medium transition-colors duration-200"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-heading font-semibold text-primary mb-3">
            Industry
          </label>
          <div className="space-y-2">
            {industries.map((industry) => (
              <button
                key={industry.value}
                onClick={() => onIndustryChange(industry.value)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md text-sm transition-all duration-200 ${
                  selectedIndustry === industry.value
                    ? 'bg-secondary text-secondary-foreground font-medium'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                <span>{industry.label}</span>
                <span className={`text-xs ${selectedIndustry === industry.value ? 'text-secondary-foreground/80' : 'text-muted-foreground'}`}>
                  {industry.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        <div>
          <label className="block text-sm font-heading font-semibold text-primary mb-3">
            Shipment Type
          </label>
          <div className="space-y-2">
            {shipmentTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => onShipmentTypeChange(type.value)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md text-sm transition-all duration-200 ${
                  selectedShipmentType === type.value
                    ? 'bg-secondary text-secondary-foreground font-medium'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                <span>{type.label}</span>
                <span className={`text-xs ${selectedShipmentType === type.value ? 'text-secondary-foreground/80' : 'text-muted-foreground'}`}>
                  {type.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        <div>
          <label className="block text-sm font-heading font-semibold text-primary mb-3">
            Geographic Region
          </label>
          <div className="space-y-2">
            {regions.map((region) => (
              <button
                key={region.value}
                onClick={() => onRegionChange(region.value)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md text-sm transition-all duration-200 ${
                  selectedRegion === region.value
                    ? 'bg-secondary text-secondary-foreground font-medium'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-primary'
                }`}
              >
                <span>{region.label}</span>
                <span className={`text-xs ${selectedRegion === region.value ? 'text-secondary-foreground/80' : 'text-muted-foreground'}`}>
                  {region.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceFilters;