'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface CaseStudy {
  id: number;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
  }[];
  image: string;
  alt: string;
}

interface SuccessStoriesProps {
  className?: string;
}

const SuccessStories = ({ className = '' }: SuccessStoriesProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeStory, setActiveStory] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Global Manufacturing Expansion",
    client: "TechParts Manufacturing",
    industry: "Electronics Manufacturing",
    challenge: "Needed to establish reliable supply chain for new Asian manufacturing facility while maintaining US operations",
    solution: "Implemented integrated freight forwarding with real-time inventory tracking and customs brokerage services",
    results: [
    { metric: "Cost Reduction", value: "32%" },
    { metric: "Delivery Time", value: "-45%" },
    { metric: "On-Time Rate", value: "99.1%" }],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cdf81921-1764654292439.png",
    alt: "Modern electronics manufacturing facility with automated assembly lines and quality control stations"
  },
  {
    id: 2,
    title: "Offshore Project Logistics",
    client: "Energy Systems Corp",
    industry: "Energy & Infrastructure",
    challenge: "Complex offshore platform construction requiring specialized heavy cargo handling and time-critical deliveries",
    solution: "Coordinated multi-modal transport with project management and specialized equipment for oversized cargo",
    results: [
    { metric: "Project Completion", value: "On Schedule" },
    { metric: "Safety Record", value: "Zero Incidents" },
    { metric: "Budget Variance", value: "-8%" }],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15ddcd18b-1768161384088.png",
    alt: "Offshore oil platform in ocean with crane lifting heavy equipment during sunset"
  },
  {
    id: 3,
    title: "E-Commerce Fulfillment Optimization",
    client: "Precision Parts Direct",
    industry: "Automotive Parts Distribution",
    challenge: "Rapid growth overwhelming existing warehousing and distribution capabilities with increasing customer demands",
    solution: "Deployed integrated warehousing solution with automated inventory management and same-day shipping capabilities",
    results: [
    { metric: "Order Accuracy", value: "99.8%" },
    { metric: "Fulfillment Speed", value: "2x Faster" },
    { metric: "Customer Satisfaction", value: "4.9/5.0" }],

    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15f63d3ca-1767958639289.png",
    alt: "Modern warehouse interior with organized shelving systems and automated conveyor belts for package sorting"
  }];


  const nextStory = () => {
    if (!isHydrated) return;
    setActiveStory((prev) => (prev + 1) % caseStudies.length);
  };

  const prevStory = () => {
    if (!isHydrated) return;
    setActiveStory((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const currentStudy = caseStudies[activeStory];

  return (
    <section className={`py-16 lg:py-24 bg-muted ${className}`}>
      <div className="w-full px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-primary mb-4">
              Success Stories That Deliver Results
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real partnerships, measurable outcomes, and logistics excellence that drives business growth
            </p>
          </div>

          <div className="bg-card rounded-xl shadow-elevated overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <AppImage
                  src={currentStudy.image}
                  alt={currentStudy.alt}
                  className="w-full h-full object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full mb-2">
                    {currentStudy.industry}
                  </span>
                  <h3 className="text-2xl font-heading font-bold text-white">
                    {currentStudy.title}
                  </h3>
                </div>
              </div>

              <div className="p-8 lg:p-12">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="BuildingOfficeIcon" size={20} className="text-secondary" />
                      <span className="text-sm font-medium text-muted-foreground">Client</span>
                    </div>
                    <p className="text-lg font-heading font-semibold text-primary">
                      {currentStudy.client}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="ExclamationTriangleIcon" size={20} className="text-warning" />
                      <span className="text-sm font-medium text-muted-foreground">Challenge</span>
                    </div>
                    <p className="text-foreground">
                      {currentStudy.challenge}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon name="LightBulbIcon" size={20} className="text-secondary" />
                      <span className="text-sm font-medium text-muted-foreground">Solution</span>
                    </div>
                    <p className="text-foreground">
                      {currentStudy.solution}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Icon name="ChartBarIcon" size={20} className="text-success" />
                      <span className="text-sm font-medium text-muted-foreground">Results</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {currentStudy.results.map((result, index) =>
                      <div key={index} className="text-center p-4 bg-muted rounded-lg">
                          <div className="text-2xl font-heading font-bold text-success mb-1">
                            {result.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {result.metric}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border p-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {caseStudies.map((_, index) =>
                <button
                  key={index}
                  onClick={() => isHydrated && setActiveStory(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                  activeStory === index ? 'w-8 bg-secondary' : 'w-2 bg-border'}`
                  }
                  aria-label={`View case study ${index + 1}`} />

                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevStory}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors duration-200"
                  aria-label="Previous case study">

                  <Icon name="ChevronLeftIcon" size={20} className="text-foreground" />
                </button>
                <button
                  onClick={nextStory}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors duration-200"
                  aria-label="Next case study">

                  <Icon name="ChevronRightIcon" size={20} className="text-foreground" />
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services-overview"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-heading font-semibold text-cta-foreground bg-cta rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105">

              View More Case Studies
              <Icon name="ArrowRightIcon" size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

};

export default SuccessStories;