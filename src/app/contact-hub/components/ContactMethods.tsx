import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ContactMethod {
  id: string;
  icon: string;
  title: string;
  description: string;
  action: string;
  actionLabel: string;
  availability: string;
  responseTime: string;
  color: string;
}

interface ContactMethodsProps {
  className?: string;
}

const ContactMethods = ({ className = '' }: ContactMethodsProps) => {
  const contactMethods: ContactMethod[] = [
    {
      id: '1',
      icon: 'PhoneIcon',
      title: 'Phone Support',
      description: 'Speak directly with our logistics specialists for immediate assistance and personalized solutions.',
      action: 'tel:+18005555678',
      actionLabel: '1-800-555-5678',
      availability: 'Mon-Fri: 6AM-10PM EST | Sat-Sun: 8AM-6PM EST',
      responseTime: 'Immediate Connection',
      color: 'secondary'
    },
    {
      id: '2',
      icon: 'EnvelopeIcon',
      title: 'Email Inquiries',
      description: 'Send detailed questions or documentation. Perfect for non-urgent matters requiring comprehensive responses.',
      action: 'mailto:support@precisionlogistics.com',
      actionLabel: 'support@precisionlogistics.com',
      availability: 'Monitored 24/7',
      responseTime: 'Within 2 Hours',
      color: 'accent'
    },
    {
      id: '3',
      icon: 'ChatBubbleLeftRightIcon',
      title: 'Live Chat',
      description: 'Real-time messaging with our support team. Get instant answers to quick questions and tracking updates.',
      action: '#',
      actionLabel: 'Start Chat Now',
      availability: 'Mon-Fri: 7AM-11PM EST',
      responseTime: 'Average: 90 Seconds',
      color: 'success'
    },
    {
      id: '4',
      icon: 'CalendarDaysIcon',
      title: 'Schedule Consultation',
      description: 'Book a dedicated time slot with our supply chain strategists for in-depth partnership discussions.',
      action: '#',
      actionLabel: 'View Available Times',
      availability: 'Flexible Scheduling',
      responseTime: 'Next Available: Today',
      color: 'primary'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; text: string; hover: string }> = {
      secondary: { bg: 'bg-secondary/10', text: 'text-secondary', hover: 'hover:bg-secondary hover:text-secondary-foreground' },
      accent: { bg: 'bg-accent/10', text: 'text-accent', hover: 'hover:bg-accent hover:text-accent-foreground' },
      success: { bg: 'bg-success/10', text: 'text-success', hover: 'hover:bg-success hover:text-success-foreground' },
      primary: { bg: 'bg-primary/10', text: 'text-primary', hover: 'hover:bg-primary hover:text-primary-foreground' }
    };
    return colorMap[color] || colorMap.primary;
  };

  return (
    <section className={`py-16 lg:py-20 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            Choose Your Preferred Contact Method
          </h2>
          <p className="text-lg text-muted-foreground">
            Multiple channels designed for your convenience. Select the option that best fits your timeline and communication preference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {contactMethods.map((method) => {
            const colors = getColorClasses(method.color);
            return (
              <div
                key={method.id}
                className="bg-card rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`flex-shrink-0 w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center`}>
                    <Icon name={method.icon as any} size={28} className={colors.text} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-heading font-bold text-primary mb-2">
                      {method.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {method.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 text-sm">
                    <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">{method.availability}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-sm">
                    <Icon name="BoltIcon" size={16} className={colors.text} />
                    <span className={`font-medium ${colors.text}`}>{method.responseTime}</span>
                  </div>
                </div>

                <a
                  href={method.action}
                  className={`flex items-center justify-center space-x-2 w-full py-3 px-6 rounded-lg font-heading font-semibold transition-all duration-300 ${colors.bg} ${colors.text} ${colors.hover}`}
                >
                  <span>{method.actionLabel}</span>
                  <Icon name="ArrowRightIcon" size={18} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;