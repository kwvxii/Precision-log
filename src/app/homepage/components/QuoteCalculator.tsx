'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface QuoteCalculatorProps {
  className?: string;
}

const QuoteCalculator = ({ className = '' }: QuoteCalculatorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState({
    serviceType: '',
    origin: '',
    destination: '',
    weight: '',
    dimensions: ''
  });
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const serviceTypes = [
    { value: 'air', label: 'Air Freight', multiplier: 2.5 },
    { value: 'sea', label: 'Sea Freight', multiplier: 1.0 },
    { value: 'land', label: 'Land Transport', multiplier: 1.5 },
    { value: 'express', label: 'Express Delivery', multiplier: 3.0 }
  ];

  const handleInputChange = (field: string, value: string) => {
    if (!isHydrated) return;
    setFormData(prev => ({ ...prev, [field]: value }));
    setEstimatedCost(null);
  };

  const calculateEstimate = () => {
    if (!isHydrated) return;

    const { serviceType, weight } = formData;
    if (!serviceType || !weight) return;

    const selectedService = serviceTypes.find(s => s.value === serviceType);
    if (!selectedService) return;

    const baseRate = 50;
    const weightNum = parseFloat(weight);
    const estimate = baseRate + (weightNum * selectedService.multiplier);
    setEstimatedCost(Math.round(estimate));
  };

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="w-full px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-5xl font-heading font-bold text-primary">
                  Get Instant Shipping Estimate
                </h2>
                <p className="text-lg text-muted-foreground">
                  Calculate your logistics costs in seconds with our intelligent quote calculator. Get transparent pricing and detailed breakdowns for your shipments.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Icon name="CheckCircleIcon" size={20} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-primary mb-1">
                      Real-Time Pricing
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Instant cost estimates based on current market rates and service availability
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Icon name="CheckCircleIcon" size={20} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-primary mb-1">
                      No Hidden Fees
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Transparent pricing with all costs included upfront—no surprises
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Icon name="CheckCircleIcon" size={20} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-primary mb-1">
                      Expert Support
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Our logistics specialists are ready to help optimize your shipping strategy
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-8 shadow-elevated border border-border">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Service Type
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => handleInputChange('serviceType', e.target.value)}
                    className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
                  >
                    <option value="">Select service type</option>
                    {serviceTypes.map((service) => (
                      <option key={service.value} value={service.value}>
                        {service.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Origin
                    </label>
                    <input
                      type="text"
                      value={formData.origin}
                      onChange={(e) => handleInputChange('origin', e.target.value)}
                      placeholder="e.g., New York, NY"
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Destination
                    </label>
                    <input
                      type="text"
                      value={formData.destination}
                      onChange={(e) => handleInputChange('destination', e.target.value)}
                      placeholder="e.g., Los Angeles, CA"
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Weight (lbs)
                    </label>
                    <input
                      type="number"
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                      placeholder="e.g., 500"
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Dimensions (L×W×H)
                    </label>
                    <input
                      type="text"
                      value={formData.dimensions}
                      onChange={(e) => handleInputChange('dimensions', e.target.value)}
                      placeholder="e.g., 48×40×36"
                      className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
                    />
                  </div>
                </div>

                <button
                  onClick={calculateEstimate}
                  disabled={!formData.serviceType || !formData.weight}
                  className="w-full px-6 py-4 text-base font-heading font-semibold text-cta-foreground bg-cta rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Calculate Estimate
                </button>

                {estimatedCost !== null && (
                  <div className="bg-success/10 border border-success/20 rounded-lg p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        Estimated Cost:
                      </span>
                      <span className="text-3xl font-heading font-bold text-success">
                        ${estimatedCost}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      This is an estimated cost. Final pricing may vary based on additional factors.
                    </p>
                    <Link
                      href="/contact-hub"
                      className="block w-full text-center px-6 py-3 text-sm font-heading font-semibold text-secondary border-2 border-secondary rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
                    >
                      Request Detailed Quote
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteCalculator;