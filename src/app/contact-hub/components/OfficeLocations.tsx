import React from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Office {
  id: string;
  name: string;
  type: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  email: string;
  hours: string;
  image: string;
  alt: string;
  lat: number;
  lng: number;
  isPrimary: boolean;
}

interface OfficeLocationsProps {
  className?: string;
}

const OfficeLocations = ({ className = '' }: OfficeLocationsProps) => {
  const offices: Office[] = [
  {
    id: '1',
    name: 'Corporate Headquarters',
    type: 'Main Office',
    address: '2500 Industrial Parkway',
    city: 'Chicago',
    state: 'IL',
    zip: '60601',
    phone: '1-800-555-5678',
    email: 'chicago@precisionlogistics.com',
    hours: 'Mon-Fri: 6AM-10PM EST | Sat-Sun: 8AM-6PM EST',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17ef18b31-1768149206338.png",
    alt: 'Modern glass and steel corporate office building with Precision Logistics signage in downtown Chicago',
    lat: 41.8781,
    lng: -87.6298,
    isPrimary: true
  },
  {
    id: '2',
    name: 'West Coast Distribution Center',
    type: 'Regional Hub',
    address: '8900 Port Access Road',
    city: 'Los Angeles',
    state: 'CA',
    zip: '90731',
    phone: '1-800-555-9012',
    email: 'losangeles@precisionlogistics.com',
    hours: 'Mon-Fri: 5AM-9PM PST | Sat: 7AM-5PM PST',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1aaaf33ca-1767521813346.png",
    alt: 'Large warehouse facility with loading docks and freight trucks at Los Angeles port distribution center',
    lat: 33.7701,
    lng: -118.2922,
    isPrimary: false
  },
  {
    id: '3',
    name: 'East Coast Operations',
    type: 'Regional Hub',
    address: '1200 Harbor Boulevard',
    city: 'Newark',
    state: 'NJ',
    zip: '07114',
    phone: '1-800-555-3456',
    email: 'newark@precisionlogistics.com',
    hours: 'Mon-Fri: 6AM-10PM EST | Sat: 8AM-6PM EST',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d132b8fa-1769727978322.png",
    alt: 'Industrial logistics facility with multiple loading bays and container storage yard in Newark port area',
    lat: 40.7357,
    lng: -74.1724,
    isPrimary: false
  }];


  return (
    <section className={`py-16 lg:py-20 bg-muted ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            Our Office Locations
          </h2>
          <p className="text-lg text-muted-foreground">
            Strategically positioned across North America to serve your supply chain needs with local expertise and global reach.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {offices.map((office) =>
          <div
            key={office.id}
            className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300">

              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={office.image}
                alt={office.alt}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />

                {office.isPrimary &&
              <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-heading font-semibold">
                    Primary Location
                  </div>
              }
              </div>

              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-primary mb-1">
                      {office.name}
                    </h3>
                    <span className="inline-flex items-center text-sm text-muted-foreground">
                      <Icon name="BuildingOfficeIcon" size={16} className="mr-1" />
                      {office.type}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <Icon name="MapPinIcon" size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                      <p>{office.address}</p>
                      <p>{office.city}, {office.state} {office.zip}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Icon name="PhoneIcon" size={18} className="text-secondary flex-shrink-0" />
                    <a href={`tel:${office.phone}`} className="text-sm text-secondary hover:text-secondary/80 transition-colors duration-200">
                      {office.phone}
                    </a>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Icon name="EnvelopeIcon" size={18} className="text-secondary flex-shrink-0" />
                    <a href={`mailto:${office.email}`} className="text-sm text-secondary hover:text-secondary/80 transition-colors duration-200">
                      {office.email}
                    </a>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Icon name="ClockIcon" size={18} className="text-secondary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">{office.hours}</p>
                  </div>
                </div>

                <a
                href={`https://www.google.com/maps?q=${office.lat},${office.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-3 px-6 bg-secondary text-secondary-foreground rounded-lg font-heading font-semibold hover:bg-secondary/90 transition-all duration-300">

                  <Icon name="MapIcon" size={18} />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="bg-card rounded-2xl overflow-hidden shadow-card">
          <div className="aspect-video w-full">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Precision Logistics Office Locations Map"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=41.8781,-87.6298&z=5&output=embed"
              className="border-0" />

          </div>
        </div>
      </div>
    </section>);

};

export default OfficeLocations;