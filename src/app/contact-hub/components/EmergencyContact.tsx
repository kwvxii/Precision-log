import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface EmergencyContactProps {
  className?: string;
}

const EmergencyContact = ({ className = '' }: EmergencyContactProps) => {
  return (
    <div className={`bg-gradient-to-br from-error to-error/90 rounded-2xl p-6 lg:p-8 shadow-elevated ${className}`}>
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-error-foreground/20 rounded-xl flex items-center justify-center">
            <Icon name="ExclamationTriangleIcon" size={24} className="text-error-foreground" />
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-heading font-bold text-error-foreground mb-2">
            Emergency Hotline
          </h3>
          <p className="text-error-foreground/90 text-sm mb-4">
            For urgent shipment issues, delays, or critical supply chain disruptions requiring immediate attention.
          </p>
          
          <div className="space-y-3">
            <a 
              href="tel:+18005551234"
              className="flex items-center space-x-3 text-error-foreground hover:text-error-foreground/80 transition-colors duration-200"
            >
              <Icon name="PhoneIcon" size={20} />
              <span className="text-lg font-heading font-semibold">1-800-555-1234</span>
            </a>
            
            <div className="flex items-center space-x-3 text-error-foreground/80 text-sm">
              <Icon name="ClockIcon" size={16} />
              <span>Available 24/7/365 - Average Response Time: 5 Minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContact;