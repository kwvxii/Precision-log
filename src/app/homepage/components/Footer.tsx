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
      { label: 'Freight Forwarding', href: '/services-overview' },
      { label: 'Supply Chain Management', href: '/services-overview' },
      { label: 'Warehousing Solutions', href: '/services-overview' },
      { label: 'Procurement Services', href: '/services-overview' }
    ],
    company: [
      { label: 'About Us', href: '/about-us' },
      { label: 'Global Network', href: '/global-network' },
      { label: 'Contact', href: '/contact-hub' },
      { label: 'Client Portal', href: '/client-portal' }
    ],
    resources: [
      { label: 'Track Shipment', href: '/client-portal' },
      { label: 'Get Quote', href: '/contact-hub' },
      { label: 'Case Studies', href: '/services-overview' },
      { label: 'Industry Insights', href: '/about-us' }
    ]
  };

  const socialLinks = [
    { icon: 'GlobeAltIcon', label: 'Website', href: '#' },
    { icon: 'EnvelopeIcon', label: 'Email', href: 'mailto:info@precisionlogistics.com' },
    { icon: 'PhoneIcon', label: 'Phone', href: 'tel:+18005551234' }
  ];

  return (
    <footer className={`bg-primary text-primary-foreground ${className}`}>
      <div className="w-full px-4 lg:px-8 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
            <div className="lg:col-span-2">
              <Link href="/homepage" className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect width="40" height="40" rx="8" fill="#FFFFFF" fillOpacity="0.1" />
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
              <p className="text-primary-foreground/80 mb-6 max-w-sm">
                Your trusted partner for global logistics excellence. Delivering precision, transparency, and reliability for over 20 years.
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <Icon name={social.icon as any} size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-heading font-bold mb-4">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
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
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-heading font-bold mb-4">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-primary-foreground/60">
                &copy; {currentYear} Precision Logistics. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="#"
                  className="text-sm text-primary-foreground/60 hover:text-accent transition-colors duration-200"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="#"
                  className="text-sm text-primary-foreground/60 hover:text-accent transition-colors duration-200"
                >
                  Terms of Service
                </Link>
                <Link
                  href="#"
                  className="text-sm text-primary-foreground/60 hover:text-accent transition-colors duration-200"
                >
                  Cookie Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;