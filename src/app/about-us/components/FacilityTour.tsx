'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface FacilityLocation {
  id: number;
  name: string;
  type: string;
  address: string;
  size: string;
  capacity: string;
  features: string[];
  image: string;
  alt: string;
  coordinates: {lat: number;lng: number;};
}

interface FacilityTourProps {
  className?: string;
}

const FacilityTour = ({ className = '' }: FacilityTourProps) => {
  const [selectedFacility, setSelectedFacility] = useState<FacilityLocation | null>(null);

  const facilities: FacilityLocation[] = [
  {
    id: 1,
    name: 'Chicago Distribution Center',
    type: 'Primary Hub',
    address: '1500 Industrial Parkway, Chicago, IL 60601',
    size: '500,000 sq ft',
    capacity: '50,000 pallets',
    features: [
    'Climate-controlled storage',
    'Automated sorting systems',
    'Cross-docking capabilities',
    '24/7 security monitoring',
    'LEED Gold certified'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15f63d3ca-1767958639289.png",
    alt: 'Large modern warehouse interior with organized inventory shelves and efficient logistics operations',
    coordinates: { lat: 41.8781, lng: -87.6298 }
  },
  {
    id: 2,
    name: 'Los Angeles Port Facility',
    type: 'International Gateway',
    address: '2800 Harbor Boulevard, Los Angeles, CA 90731',
    size: '350,000 sq ft',
    capacity: '35,000 pallets',
    features: [
    'Direct port access',
    'Customs clearance on-site',
    'Container handling',
    'Refrigerated storage',
    'Rail connectivity'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19d0c292d-1767600960695.png",
    alt: 'Modern port facility with shipping containers and efficient cargo handling equipment',
    coordinates: { lat: 33.7701, lng: -118.2926 }
  },
  {
    id: 3,
    name: 'Dallas Regional Center',
    type: 'Distribution Hub',
    address: '4200 Logistics Drive, Dallas, TX 75234',
    size: '400,000 sq ft',
    capacity: '40,000 pallets',
    features: [
    'Central US location',
    'Multi-modal transport',
    'Value-added services',
    'Advanced WMS',
    'Hazmat certified'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1512934ef-1767603781712.png",
    alt: 'Spacious distribution center with modern racking systems and organized warehouse layout',
    coordinates: { lat: 32.7767, lng: -96.7970 }
  },
  {
    id: 4,
    name: 'Atlanta Fulfillment Center',
    type: 'E-commerce Hub',
    address: '3100 Commerce Way, Atlanta, GA 30339',
    size: '300,000 sq ft',
    capacity: '30,000 pallets',
    features: [
    'Same-day shipping',
    'Pick and pack services',
    'Returns processing',
    'Kitting and assembly',
    'Real-time inventory'],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_148d146c8-1767805822454.png",
    alt: 'Modern fulfillment center with automated conveyor systems and efficient order processing',
    coordinates: { lat: 33.7490, lng: -84.3880 }
  }];


  return (
    <section className={`py-20 lg:py-28 bg-muted/30 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent text-sm font-heading font-semibold rounded-full mb-4">
            Our Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
            State-of-the-Art Infrastructure
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Strategically located facilities across North America equipped with cutting-edge technology and sustainable operations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {facilities.map((facility) =>
          <div
            key={facility.id}
            className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 group cursor-pointer"
            onClick={() => setSelectedFacility(facility)}>

              <div className="relative h-64 overflow-hidden">
                <AppImage
                src={facility.image}
                alt={facility.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-heading font-semibold rounded-full">
                    {facility.type}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full px-4 py-2 bg-secondary text-secondary-foreground font-heading font-semibold rounded-lg hover:bg-secondary/90 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <Icon name="MapPinIcon" size={18} />
                    <span>View Location</span>
                  </button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-primary mb-2">
                  {facility.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex items-start space-x-2">
                  <Icon name="MapPinIcon" size={16} className="mt-0.5 flex-shrink-0" />
                  <span>{facility.address}</span>
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground mb-1">Facility Size</p>
                    <p className="font-heading font-semibold text-primary">{facility.size}</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground mb-1">Storage Capacity</p>
                    <p className="font-heading font-semibold text-primary">{facility.capacity}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-heading font-semibold text-primary mb-2">Key Features:</p>
                  <div className="flex flex-wrap gap-2">
                    {facility.features.slice(0, 3).map((feature, index) =>
                  <span
                    key={index}
                    className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">

                        {feature}
                      </span>
                  )}
                    {facility.features.length > 3 &&
                  <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                        +{facility.features.length - 3} more
                      </span>
                  }
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="VideoCameraIcon" size={32} className="text-accent" />
            </div>
            <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-4">
              Take a Virtual Tour
            </h3>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
              Experience our facilities firsthand with immersive 360-degree virtual tours. See our operations, technology, and commitment to excellence in action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-cta text-cta-foreground font-heading font-semibold rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105">
                <Icon name="PlayIcon" size={20} />
                <span>Watch Virtual Tour</span>
              </button>
              <button className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-card text-primary font-heading font-semibold rounded-lg hover:bg-muted transition-all duration-300">
                <Icon name="CalendarIcon" size={20} />
                <span>Schedule Site Visit</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedFacility &&
      <div
        className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => setSelectedFacility(null)}>

          <div
          className="bg-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}>

            <div className="relative">
              <button
              onClick={() => setSelectedFacility(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-card/90 rounded-full hover:bg-muted transition-colors duration-200">

                <Icon name="XMarkIcon" size={24} className="text-primary" />
              </button>

              <div className="relative h-80">
                <AppImage
                src={selectedFacility.image}
                alt={selectedFacility.alt}
                className="w-full h-full object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-sm font-heading font-semibold rounded-full mb-3 inline-block">
                    {selectedFacility.type}
                  </span>
                  <h3 className="text-3xl font-heading font-bold text-primary-foreground">
                    {selectedFacility.name}
                  </h3>
                </div>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-lg font-heading font-bold text-primary mb-4">
                      Facility Details
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Icon name="MapPinIcon" size={20} className="text-accent mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Address</p>
                          <p className="text-primary">{selectedFacility.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Icon name="BuildingOfficeIcon" size={20} className="text-accent mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Facility Size</p>
                          <p className="text-primary">{selectedFacility.size}</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Icon name="CubeIcon" size={20} className="text-accent mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Storage Capacity</p>
                          <p className="text-primary">{selectedFacility.capacity}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-heading font-bold text-primary mb-4">
                      Location Map
                    </h4>
                    <div className="w-full h-48 rounded-lg overflow-hidden">
                      <iframe
                      width="100%"
                      height="100%"
                      loading="lazy"
                      title={selectedFacility.name}
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://www.google.com/maps?q=${selectedFacility.coordinates.lat},${selectedFacility.coordinates.lng}&z=14&output=embed`} />

                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-lg font-heading font-bold text-primary mb-4">
                    Key Features & Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedFacility.features.map((feature, index) =>
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">

                        <Icon name="CheckCircleIcon" size={20} className="text-success flex-shrink-0" />
                        <span className="text-primary">{feature}</span>
                      </div>
                  )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 px-6 py-3 bg-secondary text-secondary-foreground font-heading font-semibold rounded-lg hover:bg-secondary/90 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <Icon name="VideoCameraIcon" size={20} />
                    <span>Virtual Tour</span>
                  </button>
                  <button className="flex-1 px-6 py-3 bg-accent text-accent-foreground font-heading font-semibold rounded-lg hover:bg-accent/90 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <Icon name="CalendarIcon" size={20} />
                    <span>Schedule Visit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </section>);

};

export default FacilityTour;