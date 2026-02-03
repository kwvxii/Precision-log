'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface NewsletterSectionProps {
  className?: string;
}

const NewsletterSection = ({ className = '' }: NewsletterSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubscribing(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubscribing(false);
    setSubscribeSuccess(true);
    setEmail('');

    setTimeout(() => {
      setSubscribeSuccess(false);
    }, 5000);
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-20 bg-gradient-to-br from-primary to-secondary ${className}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-primary-foreground/20 rounded w-3/4 mx-auto" />
            <div className="h-12 bg-primary-foreground/20 rounded w-full" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-20 bg-gradient-to-br from-primary to-secondary ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/20 rounded-2xl mb-6">
            <Icon name="EnvelopeIcon" size={32} className="text-accent" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">
            Stay Informed with Industry Insights
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Subscribe to our newsletter for weekly logistics trends, supply chain optimization tips, regulatory updates, and exclusive webinar invitations.
          </p>
        </div>

        {subscribeSuccess ? (
          <div className="bg-success/20 border border-success rounded-xl p-6 flex items-center justify-center space-x-4">
            <Icon name="CheckCircleIcon" size={32} className="text-success flex-shrink-0" />
            <div>
              <h3 className="text-xl font-heading font-semibold text-primary-foreground mb-1">
                Successfully Subscribed!
              </h3>
              <p className="text-sm text-primary-foreground/80">
                Check your inbox for a confirmation email and welcome message.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your email address"
                  className={`w-full px-6 py-4 rounded-lg border ${
                    error ? 'border-error' : 'border-primary-foreground/20'
                  } bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200`}
                />
                {error && (
                  <p className="mt-2 text-sm text-error flex items-center space-x-1">
                    <Icon name="ExclamationCircleIcon" size={14} />
                    <span>{error}</span>
                  </p>
                )}
              </div>
              
              <button
                type="submit"
                disabled={isSubscribing}
                className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-heading font-semibold hover:bg-accent/90 transition-all duration-300 hover:shadow-interactive disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                {isSubscribing ? (
                  <>
                    <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Icon name="ArrowRightIcon" size={20} />
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-primary-foreground/70 text-center mt-4">
              By subscribing, you agree to receive marketing emails from Precision Logistics. Unsubscribe anytime.
            </p>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-foreground/10 rounded-xl mb-3">
              <Icon name="NewspaperIcon" size={24} className="text-primary-foreground" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-primary-foreground mb-1">
              Weekly Insights
            </h3>
            <p className="text-sm text-primary-foreground/80">
              Industry trends and analysis
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-foreground/10 rounded-xl mb-3">
              <Icon name="AcademicCapIcon" size={24} className="text-primary-foreground" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-primary-foreground mb-1">
              Expert Webinars
            </h3>
            <p className="text-sm text-primary-foreground/80">
              Exclusive learning opportunities
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-foreground/10 rounded-xl mb-3">
              <Icon name="BellAlertIcon" size={24} className="text-primary-foreground" />
            </div>
            <h3 className="text-lg font-heading font-semibold text-primary-foreground mb-1">
              Priority Updates
            </h3>
            <p className="text-sm text-primary-foreground/80">
              First access to new services
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;