import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface SocialPlatform {
  id: string;
  name: string;
  icon: string;
  handle: string;
  url: string;
  responseTime: string;
  followers: string;
  color: string;
}

interface SocialMediaSectionProps {
  className?: string;
}

const SocialMediaSection = ({ className = '' }: SocialMediaSectionProps) => {
  const socialPlatforms: SocialPlatform[] = [
    {
      id: '1',
      name: 'LinkedIn',
      icon: 'BuildingOffice2Icon',
      handle: '@PrecisionLogistics',
      url: 'https://linkedin.com/company/precisionlogistics',
      responseTime: 'Within 4 Hours',
      followers: '12.5K Followers',
      color: 'secondary'
    },
    {
      id: '2',
      name: 'Twitter',
      icon: 'ChatBubbleLeftIcon',
      handle: '@PrecisionLog',
      url: 'https://twitter.com/precisionlog',
      responseTime: 'Within 2 Hours',
      followers: '8.2K Followers',
      color: 'accent'
    },
    {
      id: '3',
      name: 'Facebook',
      icon: 'UserGroupIcon',
      handle: 'PrecisionLogisticsInc',
      url: 'https://facebook.com/precisionlogisticsinc',
      responseTime: 'Within 6 Hours',
      followers: '5.8K Followers',
      color: 'primary'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; text: string; hover: string }> = {
      secondary: { bg: 'bg-secondary/10', text: 'text-secondary', hover: 'hover:bg-secondary hover:text-secondary-foreground' },
      accent: { bg: 'bg-accent/10', text: 'text-accent', hover: 'hover:bg-accent hover:text-accent-foreground' },
      primary: { bg: 'bg-primary/10', text: 'text-primary', hover: 'hover:bg-primary hover:text-primary-foreground' }
    };
    return colorMap[color] || colorMap.primary;
  };

  return (
    <section className={`py-16 lg:py-20 bg-muted ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            Connect on Social Media
          </h2>
          <p className="text-lg text-muted-foreground">
            Follow us for industry insights, company updates, and real-time logistics news. Our social media team monitors all channels during business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {socialPlatforms.map((platform) => {
            const colors = getColorClasses(platform.color);
            return (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={platform.icon as any} size={32} className={colors.text} />
                  </div>

                  <h3 className="text-xl font-heading font-bold text-primary mb-2">
                    {platform.name}
                  </h3>

                  <p className={`text-sm font-medium mb-4 ${colors.text}`}>
                    {platform.handle}
                  </p>

                  <div className="space-y-2 mb-6 w-full">
                    <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="ClockIcon" size={16} />
                      <span>{platform.responseTime}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="UsersIcon" size={16} />
                      <span>{platform.followers}</span>
                    </div>
                  </div>

                  <div className={`flex items-center space-x-2 text-sm font-heading font-semibold ${colors.text}`}>
                    <span>Follow Us</span>
                    <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialMediaSection;