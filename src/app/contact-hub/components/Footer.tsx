import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface FooterProps {
  className?: string;
}

const Footer = ({ className = '' }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Services Overview', href: '/services-overview' },
      { label: 'Global Network', href: '/global-network' },
      { label: 'Client Portal', href: '/client-portal' }
    ],
    company: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Contact Hub', href: '/contact-hub' }
    ],
    support: [
      { label: 'Emergency Hotline', href: 'tel:+18005551234' },
      { label: 'Email Support', href: 'mailto:support@precisionlogistics.com' }
    ]
  };

  return (
    <footer className={`bg-primary text-primary-foreground ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div>
            <Link href="/homepage" className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="40" height="40" rx="8" fill="#FFFFFF" />
                  <path
                    d="M12 20L20 12L28 20M20 12V28"
                    stroke="#F57C00"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="20" cy="24" r="2" fill="#4A90E2" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading font-bold leading-none tracking-tight">
                  Precision
                </span>
                <span className="text-sm font-heading font-semibold text-accent leading-none">
                  Logistics
                </span>
              </div>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-4">
              Your trusted partner in global supply chain solutions. Delivering precision, transparency, and reliability since 2004.
            </p>
            <div className="flex items-center space-x-3">
              <a
                href="https://linkedin.com/company/precisionlogistics"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-200"
              >
                <Icon name="BuildingOffice2Icon" size={20} />
              </a>
              <a
                href="https://twitter.com/precisionlog"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-200"
              >
                <Icon name="ChatBubbleLeftIcon" size={20} />
              </a>
              <a
                href="https://facebook.com/precisionlogisticsinc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-200"
              >
                <Icon name="UserGroupIcon" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-heading font-bold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-heading font-bold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-heading font-bold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-primary-foreground/20">
              <p className="text-sm text-primary-foreground/80 mb-2">24/7 Emergency Line</p>
              <a
                href="tel:+18005551234"
                className="text-lg font-heading font-bold text-accent hover:text-accent/80 transition-colors duration-200"
              >
                1-800-555-1234
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-primary-foreground/70">
              &copy; {currentYear} Precision Logistics. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link
                href="/privacy"
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-primary-foreground/70 hover:text-accent transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;