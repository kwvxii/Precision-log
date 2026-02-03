'use client';

import React, { useState } from 'react';
import InteractiveMap from './InteractiveMap';
import RegionDetails from './RegionDetails';
import PartnerSpotlight from './PartnerSpotlight';
import ServiceFilter from './ServiceFilter';
import PartnerLogos from './PartnerLogos';
import ShippingRoutes from './ShippingRoutes';
import PartnershipInquiry from './PartnershipInquiry';

interface Region {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  coverage: string[];
  partners: number;
  capacity: 'high' | 'medium' | 'low';
  services: string[];
}

const GlobalNetworkInteractive = () => {
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [filteredServices, setFilteredServices] = useState<string[]>([]);

  const handleRegionSelect = (region: Region) => {
    setSelectedRegion(region);
  };

  const handleFilterChange = (services: string[]) => {
    setFilteredServices(services);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <InteractiveMap onRegionSelect={handleRegionSelect} />
        </div>
        <div>
          <RegionDetails region={selectedRegion} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <PartnerSpotlight />
        </div>
        <div>
          <ServiceFilter onFilterChange={handleFilterChange} />
        </div>
      </div>

      <PartnerLogos />

      <ShippingRoutes />

      <PartnershipInquiry />
    </div>
  );
};

export default GlobalNetworkInteractive;