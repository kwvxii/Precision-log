import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: string;
}

interface CompanyStoryProps {
  className?: string;
}

const CompanyStory = ({ className = '' }: CompanyStoryProps) => {
  const milestones: Milestone[] = [
    {
      year: '2004',
      title: 'Foundation & Vision',
      description: 'Started with a single warehouse and a commitment to redefine logistics reliability in North America.',
      icon: 'RocketLaunchIcon'
    },
    {
      year: '2008',
      title: 'Regional Expansion',
      description: 'Expanded operations to 5 strategic locations, establishing our multi-modal transportation network.',
      icon: 'MapIcon'
    },
    {
      year: '2012',
      title: 'Technology Integration',
      description: 'Launched real-time tracking platform and automated warehouse management systems.',
      icon: 'ComputerDesktopIcon'
    },
    {
      year: '2016',
      title: 'Global Network',
      description: 'Established international partnerships across 25 countries, enabling seamless global logistics.',
      icon: 'GlobeAltIcon'
    },
    {
      year: '2020',
      title: 'Sustainability Initiative',
      description: 'Committed to carbon-neutral operations by 2030, investing in green fleet and renewable energy.',
      icon: 'SparklesIcon'
    },
    {
      year: '2024',
      title: 'AI-Powered Solutions',
      description: 'Integrated predictive analytics and AI-driven route optimization for maximum efficiency.',
      icon: 'CpuChipIcon'
    }
  ];

  return (
    <section className={`py-20 lg:py-28 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent text-sm font-heading font-semibold rounded-full mb-4">
            Our Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
            Two Decades of Innovation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From humble beginnings to industry leadership, our story is one of continuous improvement, strategic growth, and unwavering dedication to client success.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden lg:block" />
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="bg-card p-6 lg:p-8 rounded-xl shadow-card hover:shadow-elevated transition-shadow duration-300">
                    <div className="flex items-center gap-3 mb-4 lg:justify-end">
                      <span className="text-4xl font-heading font-bold text-accent">{milestone.year}</span>
                    </div>
                    <h3 className="text-xl font-heading font-bold text-primary mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center shadow-interactive">
                    <Icon name={milestone.icon as any} size={32} className="text-secondary-foreground" />
                  </div>
                </div>

                <div className="flex-1 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary-foreground mb-4">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses that trust Precision Logistics for their supply chain needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact-hub"
              className="inline-flex items-center justify-center px-8 py-4 bg-cta text-cta-foreground font-heading font-semibold rounded-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105"
            >
              Get Started Today
              <Icon name="ArrowRightIcon" size={20} className="ml-2" />
            </a>
            <a
              href="/services-overview"
              className="inline-flex items-center justify-center px-8 py-4 bg-card text-primary font-heading font-semibold rounded-lg hover:bg-muted transition-all duration-300"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStory;