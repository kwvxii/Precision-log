import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Route {
  id: number;
  name: string;
  origin: string;
  destination: string;
  transitTime: string;
  frequency: string;
  volume: string;
}

const ShippingRoutes = () => {
  const majorRoutes: Route[] = [
    {
      id: 1,
      name: 'Trans-Pacific Express',
      origin: 'Los Angeles, USA',
      destination: 'Shanghai, China',
      transitTime: '14-16 days',
      frequency: 'Daily',
      volume: 'High'
    },
    {
      id: 2,
      name: 'Atlantic Bridge',
      origin: 'New York, USA',
      destination: 'Rotterdam, Netherlands',
      transitTime: '10-12 days',
      frequency: 'Daily',
      volume: 'High'
    },
    {
      id: 3,
      name: 'North American Corridor',
      origin: 'Toronto, Canada',
      destination: 'Mexico City, Mexico',
      transitTime: '5-7 days',
      frequency: 'Daily',
      volume: 'Medium'
    },
    {
      id: 4,
      name: 'Asia-Europe Link',
      origin: 'Singapore',
      destination: 'Hamburg, Germany',
      transitTime: '18-21 days',
      frequency: '3x weekly',
      volume: 'High'
    },
    {
      id: 5,
      name: 'Middle East Gateway',
      origin: 'Dubai, UAE',
      destination: 'Mumbai, India',
      transitTime: '7-9 days',
      frequency: '5x weekly',
      volume: 'Medium'
    },
    {
      id: 6,
      name: 'South American Route',
      origin: 'Miami, USA',
      destination: 'São Paulo, Brazil',
      transitTime: '12-15 days',
      frequency: '2x weekly',
      volume: 'Medium'
    }
  ];

  const getVolumeColor = (volume: string) => {
    switch (volume) {
      case 'High':
        return 'bg-success/10 text-success border-success/20';
      case 'Medium':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-heading font-bold text-primary mb-1">Major Shipping Routes</h3>
          <p className="text-sm text-muted-foreground">Our most frequently used logistics corridors</p>
        </div>
        <Icon name="MapIcon" size={32} className="text-accent" />
      </div>

      <div className="space-y-4">
        {majorRoutes.map((route) => (
          <div
            key={route.id}
            className="p-4 bg-muted/30 rounded-lg border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="text-base font-heading font-semibold text-primary mb-2">{route.name}</h4>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="MapPinIcon" size={16} className="text-secondary" />
                  <span>{route.origin}</span>
                  <Icon name="ArrowRightIcon" size={16} className="text-accent" />
                  <Icon name="MapPinIcon" size={16} className="text-secondary" />
                  <span>{route.destination}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getVolumeColor(route.volume)}`}>
                {route.volume} Volume
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Icon name="ClockIcon" size={16} className="text-secondary" />
                <div>
                  <p className="text-xs text-muted-foreground">Transit Time</p>
                  <p className="text-sm font-medium text-foreground">{route.transitTime}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="CalendarIcon" size={16} className="text-secondary" />
                <div>
                  <p className="text-xs text-muted-foreground">Frequency</p>
                  <p className="text-sm font-medium text-foreground">{route.frequency}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Need a custom route?</p>
          <button className="px-4 py-2 bg-accent text-accent-foreground rounded-lg text-sm font-heading font-semibold hover:bg-accent/90 transition-all duration-300">
            Request Quote
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingRoutes;