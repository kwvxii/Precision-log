'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface FAQSectionProps {
  className?: string;
}

const FAQSection = ({ className = '' }: FAQSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'What are your customer support hours?',
      answer: 'Our main support line operates Monday-Friday 6AM-10PM EST and Saturday-Sunday 8AM-6PM EST. For urgent matters, our 24/7 emergency hotline (1-800-555-1234) is always available with an average response time of 5 minutes.',
      category: 'Support'
    },
    {
      id: '2',
      question: 'How quickly can I expect a response to my inquiry?',
      answer: 'Response times vary by channel: Phone calls are answered immediately during business hours, live chat averages 90 seconds, emails receive responses within 2 hours during business hours, and social media inquiries are addressed within 2-6 hours depending on the platform.',
      category: 'Response Times'
    },
    {
      id: '3',
      question: 'Can I schedule a consultation with a logistics specialist?',
      answer: 'Absolutely! Use our "Schedule Consultation" option to book a dedicated time slot with our supply chain strategists. We offer flexible scheduling with same-day availability in most cases. Consultations can be conducted via phone, video call, or in-person at any of our office locations.',
      category: 'Consultations'
    },
    {
      id: '4',
      question: 'What information should I include in my quote request?',
      answer: 'For the most accurate quote, please provide: shipment origin and destination, cargo type and dimensions, weight and quantity, desired delivery timeline, any special handling requirements, and your preferred service level. Our intelligent quote engine will process this information and provide an instant estimate.',
      category: 'Quotes'
    },
    {
      id: '5',
      question: 'Do you offer emergency or after-hours support?',
      answer: 'Yes! Our 24/7 emergency hotline (1-800-555-1234) handles urgent shipment issues, delays, and critical supply chain disruptions at any time. This service is available 365 days a year with an average response time of 5 minutes.',
      category: 'Emergency Support'
    },
    {
      id: '6',
      question: 'How can I track my shipment or get status updates?',
      answer: 'You can track shipments through our online tracking portal, by calling our support line, via email inquiry, or through our mobile app. Real-time updates are available 24/7, and you can set up automatic notifications for key shipment milestones.',
      category: 'Tracking'
    }
  ];

  const toggleFAQ = (id: string) => {
    if (!isHydrated) return;
    setOpenId(openId === id ? null : id);
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-20 bg-background ${className}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-3/4 mx-auto" />
            <div className="h-4 bg-muted rounded w-1/2 mx-auto" />
            <div className="space-y-3 mt-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-muted rounded" />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-20 bg-background ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Quick answers to common questions about contacting Precision Logistics.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-colors duration-200"
              >
                <div className="flex-1 pr-4">
                  <span className="inline-block text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded mb-2">
                    {faq.category}
                  </span>
                  <h3 className="text-lg font-heading font-semibold text-primary">
                    {faq.question}
                  </h3>
                </div>
                <Icon
                  name="ChevronDownIcon"
                  size={24}
                  className={`text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openId === faq.id ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="mailto:support@precisionlogistics.com"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-heading font-semibold hover:bg-secondary/90 transition-all duration-300"
          >
            <Icon name="EnvelopeIcon" size={18} />
            <span>Contact Support</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;