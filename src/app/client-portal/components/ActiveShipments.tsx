import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Shipment {
  id: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  status: 'in-transit' | 'delivered' | 'pending' | 'delayed';
  progress: number;
  estimatedDelivery: string;
  carrier: string;
}

interface ActiveShipmentsProps {
  shipments: Shipment[];
  onTrackShipment: (trackingNumber: string) => void;
}

const ActiveShipments = ({ shipments, onTrackShipment }: ActiveShipmentsProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-transit':
        return 'bg-secondary/10 text-secondary';
      case 'delivered':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-warning/10 text-warning';
      case 'delayed':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'in-transit':
        return 'TruckIcon';
      case 'delivered':
        return 'CheckCircleIcon';
      case 'pending':
        return 'ClockIcon';
      case 'delayed':
        return 'ExclamationTriangleIcon';
      default:
        return 'InformationCircleIcon';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-primary">
            Active Shipments
          </h2>
          <span className="text-sm text-muted-foreground">
            {shipments.length} shipments
          </span>
        </div>
      </div>
      <div className="divide-y divide-border">
        {shipments.map((shipment) => (
          <div
            key={shipment.id}
            className="p-6 hover:bg-muted/30 transition-colors duration-200"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-primary mb-1">
                      Tracking: {shipment.trackingNumber}
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="MapPinIcon" size={16} />
                      <span>
                        {shipment.origin} → {shipment.destination}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      shipment.status
                    )}`}
                  >
                    <Icon name={getStatusIcon(shipment.status) as any} size={14} />
                    <span className="capitalize">
                      {shipment.status.replace('-', ' ')}
                    </span>
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-primary">
                      {shipment.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-secondary h-full rounded-full transition-all duration-500"
                      style={{ width: `${shipment.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="CalendarIcon" size={16} />
                    <span>ETA: {shipment.estimatedDelivery}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="BuildingOfficeIcon" size={16} />
                    <span>{shipment.carrier}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onTrackShipment(shipment.trackingNumber)}
                className="flex items-center justify-center space-x-2 px-4 py-2 text-sm font-medium text-secondary border border-secondary rounded-md hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 whitespace-nowrap"
              >
                <Icon name="MagnifyingGlassIcon" size={16} />
                <span>Track Details</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveShipments;