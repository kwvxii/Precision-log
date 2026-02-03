'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Metric {
  id: number;
  value: string;
  label: string;
  icon: string;
}

interface Certification {
  id: number;
  name: string;
  description: string;
}

interface TrustIndicatorsProps {
  className?: string;
}

const TrustIndicators = ({ className = '' }: TrustIndicatorsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCertIndex, setActiveCertIndex] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setActiveCertIndex((prev) => (prev + 1) % certifications.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHydrated]);

  const metrics: Metric[] = [
    {
      id: 1,
      value: "98.7%",
      label: "On-Time Delivery Rate",
      icon: "ClockIcon"
    },
    {
      id: 2,
      value: "20+",
      label: "Years of Excellence",
      icon: "TrophyIcon"
    },
    {
      id: 3,
      value: "500+",
      label: "Global Partners",
      icon: "GlobeAltIcon"
    },
    {
      id: 4,
      value: "99.2%",
      label: "Customer Satisfaction",
      icon: "StarIcon"
    }
  ];

  const certifications: Certification[] = [
    {
      id: 1,
      name: "ISO 9001:2015 Certified",
      description: "Quality management systems certification ensuring consistent service excellence"
    },
    {
      id: 2,
      name: "C-TPAT Certified",
      description: "Customs-Trade Partnership Against Terrorism for enhanced supply chain security"
    },
    {
      id: 3,
      name: "IATA Accredited",
      description: "International Air Transport Association accreditation for air cargo services"
    },
    {
      id: 4,
      name: "DOT Compliant",
      description: "Department of Transportation compliance for safe and legal freight operations"
    }
  ];

  const clientLogos = [
    { id: 1, name: "Manufacturing Corp" },
    { id: 2, name: "Global Industries" },
    { id: 3, name: "Tech Solutions Inc" },
    { id: 4, name: "Energy Systems" },
    { id: 5, name: "Precision Parts" },
    { id: 6, name: "Advanced Materials" }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-muted ${className}`}>
      <div className="w-full px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-primary mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Two decades of proven excellence in logistics and supply chain management
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {metrics.map((metric) => (
              <div
                key={metric.id}
                className="bg-card rounded-xl p-6 lg:p-8 shadow-card text-center hover:shadow-elevated transition-all duration-300"
              >
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon name={metric.icon as any} size={24} className="text-secondary" />
                </div>
                <div className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-2">
                  {metric.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-xl p-8 lg:p-12 shadow-card mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-heading font-bold text-primary mb-2">
                Industry Certifications
              </h3>
              <p className="text-muted-foreground">
                Maintaining the highest standards in logistics and compliance
              </p>
            </div>

            <div className="relative h-32 overflow-hidden">
              {certifications.map((cert, index) => (
                <div
                  key={cert.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    index === activeCertIndex
                      ? 'opacity-100 translate-y-0' :'opacity-0 translate-y-4'
                  }`}
                >
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <Icon name="ShieldCheckIcon" size={28} className="text-success" />
                      <h4 className="text-xl font-heading font-bold text-primary">
                        {cert.name}
                      </h4>
                    </div>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 mt-6">
              {certifications.map((_, index) => (
                <button
                  key={index}
                  onClick={() => isHydrated && setActiveCertIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeCertIndex === index ? 'w-8 bg-secondary' : 'w-2 bg-border'
                  }`}
                  aria-label={`View certification ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-xl font-heading font-bold text-primary mb-8">
              Trusted by Leading Companies
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {clientLogos.map((client) => (
                <div
                  key={client.id}
                  className="bg-card rounded-lg p-6 shadow-card hover:shadow-elevated transition-all duration-300 flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Icon name="BuildingOfficeIcon" size={24} className="text-primary" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">
                      {client.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;