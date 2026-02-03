'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
  link: string;
}

interface ServiceSelectorProps {
  className?: string;
}

const ServiceSelector = ({ className = '' }: ServiceSelectorProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const services: Service[] = [
    {
      id: 1,
      title: "Freight Forwarding",
      description: "Comprehensive air, sea, and land freight solutions with real-time tracking and customs clearance support.",
      icon: "TruckIcon",
      features: ["Global Coverage", "Real-Time Tracking", "Customs Support"],
      link: "/services-overview"
    },
    {
      id: 2,
      title: "Supply Chain Management",
      description: "End-to-end supply chain optimization with inventory management and demand forecasting analytics.",
      icon: "ChartBarIcon",
      features: ["Inventory Control", "Analytics", "Optimization"],
      link: "/services-overview"
    },
    {
      id: 3,
      title: "Warehousing Solutions",
      description: "Secure storage facilities with climate control, 24/7 monitoring, and flexible space configurations.",
      icon: "BuildingStorefrontIcon",
      features: ["Secure Storage", "Climate Control", "Flexible Space"],
      link: "/services-overview"
    },
    {
      id: 4,
      title: "Procurement Services",
      description: "Strategic sourcing and vendor management with quality assurance and cost optimization strategies.",
      icon: "ShoppingCartIcon",
      features: ["Vendor Management", "Quality Assurance", "Cost Savings"],
      link: "/services-overview"
    },
    {
      id: 5,
      title: "Project Logistics",
      description: "Specialized handling for complex projects including heavy machinery, offshore operations, and time-critical deliveries.",
      icon: "CogIcon",
      features: ["Heavy Cargo", "Offshore Support", "Time-Critical"],
      link: "/services-overview"
    },
    {
      id: 6,
      title: "Customs Brokerage",
      description: "Expert customs clearance services with compliance management and documentation support for international shipments.",
      icon: "DocumentTextIcon",
      features: ["Compliance", "Documentation", "Fast Clearance"],
      link: "/services-overview"
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="w-full px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-primary mb-4">
              Comprehensive Logistics Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From freight forwarding to supply chain optimization, we provide end-to-end logistics services tailored to your business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.link}
                onMouseEnter={() => isHydrated && setHoveredService(service.id)}
                onMouseLeave={() => isHydrated && setHoveredService(null)}
                className="group relative bg-card rounded-xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-secondary"
              >
                <div className="flex flex-col h-full">
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 ${
                    hoveredService === service.id ? 'bg-secondary' : 'bg-muted'
                  }`}>
                    <Icon
                      name={service.icon as any}
                      size={28}
                      className={`transition-colors duration-300 ${
                        hoveredService === service.id ? 'text-secondary-foreground' : 'text-primary'
                      }`}
                    />
                  </div>

                  <h3 className="text-xl font-heading font-bold text-primary mb-3 group-hover:text-secondary transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 flex-grow">
                    {service.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Icon name="CheckCircleIcon" size={16} className="text-success flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center text-secondary font-medium group-hover:gap-2 transition-all duration-300">
                    <span>Learn More</span>
                    <Icon
                      name="ArrowRightIcon"
                      size={20}
                      className="transform group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services-overview"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-heading font-semibold text-secondary border-2 border-secondary rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:shadow-interactive"
            >
              View All Services
              <Icon name="ArrowRightIcon" size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSelector;