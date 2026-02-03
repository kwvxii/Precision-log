'use client';

import React, { useState, useEffect } from 'react';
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

interface InteractiveMapProps {
  onRegionSelect: (region: Region) => void;
}

const InteractiveMap = ({ onRegionSelect }: InteractiveMapProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const regions: Region[] = [
    {
      id: 'north-america',
      name: 'North America',
      coordinates: { x: 20, y: 30 },
      coverage: ['USA', 'Canada', 'Mexico'],
      partners: 45,
      capacity: 'high',
      services: ['Freight Forwarding', 'Warehousing', 'Customs Brokerage', 'Last-Mile Delivery']
    },
    {
      id: 'europe',
      name: 'Europe',
      coordinates: { x: 50, y: 25 },
      coverage: ['UK', 'Germany', 'France', 'Netherlands', 'Spain'],
      partners: 38,
      capacity: 'high',
      services: ['Freight Forwarding', 'Cross-Border Logistics', 'Warehousing']
    },
    {
      id: 'asia-pacific',
      name: 'Asia Pacific',
      coordinates: { x: 75, y: 40 },
      coverage: ['China', 'Japan', 'Singapore', 'Australia', 'India'],
      partners: 52,
      capacity: 'high',
      services: ['Freight Forwarding', 'Manufacturing Logistics', 'Port Services']
    },
    {
      id: 'south-america',
      name: 'South America',
      coordinates: { x: 30, y: 65 },
      coverage: ['Brazil', 'Argentina', 'Chile', 'Colombia'],
      partners: 18,
      capacity: 'medium',
      services: ['Freight Forwarding', 'Customs Brokerage']
    },
    {
      id: 'middle-east',
      name: 'Middle East',
      coordinates: { x: 58, y: 45 },
      coverage: ['UAE', 'Saudi Arabia', 'Qatar'],
      partners: 22,
      capacity: 'medium',
      services: ['Freight Forwarding', 'Project Cargo', 'Warehousing']
    },
    {
      id: 'africa',
      name: 'Africa',
      coordinates: { x: 52, y: 55 },
      coverage: ['South Africa', 'Egypt', 'Kenya'],
      partners: 12,
      capacity: 'low',
      services: ['Freight Forwarding', 'Project Cargo']
    }
  ];

  const handleRegionClick = (region: Region) => {
    if (!isHydrated) return;
    setSelectedRegion(region.id);
    onRegionSelect(region);
  };

  const getCapacityColor = (capacity: string) => {
    switch (capacity) {
      case 'high':
        return 'bg-success';
      case 'medium':
        return 'bg-warning';
      case 'low':
        return 'bg-error';
      default:
        return 'bg-muted';
    }
  };

  if (!isHydrated) {
    return (
      <div className="relative w-full h-[500px] bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Icon name="GlobeAltIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Loading interactive map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[500px] bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg overflow-hidden border border-border">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1" className="text-border" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />

        {regions.map((region) => (
          <g key={region.id}>
            <circle
              cx={region.coordinates.x}
              cy={region.coordinates.y}
              r={hoveredRegion === region.id ? '4' : '3'}
              className={`cursor-pointer transition-all duration-300 ${
                selectedRegion === region.id
                  ? 'fill-accent stroke-accent' :'fill-secondary stroke-secondary hover:fill-accent hover:stroke-accent'
              }`}
              strokeWidth="0.5"
              onClick={() => handleRegionClick(region)}
              onMouseEnter={() => setHoveredRegion(region.id)}
              onMouseLeave={() => setHoveredRegion(null)}
            />
            <text
              x={region.coordinates.x}
              y={region.coordinates.y - 5}
              textAnchor="middle"
              className="text-[3px] font-semibold fill-primary pointer-events-none"
            >
              {region.name}
            </text>
            <circle
              cx={region.coordinates.x + 4}
              cy={region.coordinates.y - 3}
              r="1"
              className={`${getCapacityColor(region.capacity)} pointer-events-none`}
            />
          </g>
        ))}

        {regions.map((region, index) => {
          if (index === 0) return null;
          const prevRegion = regions[index - 1];
          return (
            <line
              key={`line-${region.id}`}
              x1={prevRegion.coordinates.x}
              y1={prevRegion.coordinates.y}
              x2={region.coordinates.x}
              y2={region.coordinates.y}
              stroke="currentColor"
              strokeWidth="0.2"
              strokeDasharray="1,1"
              className="text-secondary/30"
            />
          );
        })}
      </svg>

      <div className="absolute top-4 right-4 bg-card/95 backdrop-blur-sm rounded-lg p-4 shadow-elevated border border-border">
        <h4 className="text-sm font-heading font-semibold text-primary mb-3">Capacity Legend</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-xs text-muted-foreground">High Capacity</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-xs text-muted-foreground">Medium Capacity</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-error" />
            <span className="text-xs text-muted-foreground">Low Capacity</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;