'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
}

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigationItems: NavigationItem[] = [
    { label: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { label: 'Services', href: '/services-overview', icon: 'CubeIcon' },
    { label: 'About', href: '/about-us', icon: 'InformationCircleIcon' },
    { label: 'Contact', href: '/contact-hub', icon: 'PhoneIcon' },
  ];

  const moreMenuItems: NavigationItem[] = [
    { label: 'Global Network', href: '/global-network', icon: 'GlobeAltIcon' },
    { label: 'Client Portal', href: '/client-portal', icon: 'UserCircleIcon' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const isActiveRoute = (href: string) => pathname === href;

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-card shadow-md' : 'bg-card'
      } ${className}`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 lg:px-8">
          <Link
            href="/homepage"
            className="flex items-center space-x-3 group"
            onClick={closeMobileMenu}
          >
            <div className="relative">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:scale-105"
              >
                <rect width="40" height="40" rx="8" fill="#0A2A4A" />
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
              <span className="text-xl font-heading font-bold text-primary leading-none tracking-tight">
                Precision
              </span>
              <span className="text-sm font-heading font-semibold text-accent leading-none">
                Logistics
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-md group ${
                  isActiveRoute(item.href)
                    ? 'text-primary bg-muted' :'text-muted-foreground hover:text-primary hover:bg-muted/50'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {isActiveRoute(item.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-accent rounded-full" />
                )}
              </Link>
            ))}

            <div className="relative group">
              <button className="flex items-center space-x-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-muted/50 rounded-md transition-all duration-300">
                <span>More</span>
                <Icon name="ChevronDownIcon" size={16} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-card shadow-elevated rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right">
                <div className="py-2">
                  {moreMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center space-x-3 px-4 py-2.5 text-sm transition-colors duration-200 ${
                        isActiveRoute(item.href)
                          ? 'text-primary bg-muted font-medium' :'text-muted-foreground hover:text-primary hover:bg-muted/50'
                      }`}
                    >
                      {item.icon && <Icon name={item.icon as any} size={18} />}
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/contact-hub"
              className="px-5 py-2.5 text-sm font-heading font-semibold text-secondary border-2 border-secondary rounded-md hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 hover:shadow-interactive"
            >
              Get Quote
            </Link>
            <Link
              href="/client-portal"
              className="px-5 py-2.5 text-sm font-heading font-semibold text-cta-foreground bg-cta rounded-md hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive hover:scale-105"
            >
              Client Portal
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-muted-foreground hover:text-primary transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            <Icon
              name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={24}
            />
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 bg-card z-40 lg:hidden overflow-y-auto">
          <nav className="flex flex-col p-4 space-y-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className={`flex items-center space-x-3 px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                  isActiveRoute(item.href)
                    ? 'text-primary bg-muted' :'text-muted-foreground hover:text-primary hover:bg-muted/50'
                }`}
              >
                {item.icon && <Icon name={item.icon as any} size={20} />}
                <span>{item.label}</span>
              </Link>
            ))}

            <div className="pt-2 pb-2">
              <div className="h-px bg-border" />
            </div>

            {moreMenuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className={`flex items-center space-x-3 px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                  isActiveRoute(item.href)
                    ? 'text-primary bg-muted' :'text-muted-foreground hover:text-primary hover:bg-muted/50'
                }`}
              >
                {item.icon && <Icon name={item.icon as any} size={20} />}
                <span>{item.label}</span>
              </Link>
            ))}

            <div className="pt-4 space-y-3">
              <Link
                href="/contact-hub"
                onClick={closeMobileMenu}
                className="flex items-center justify-center w-full px-5 py-3 text-base font-heading font-semibold text-secondary border-2 border-secondary rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
              >
                Get Quote
              </Link>
              <Link
                href="/client-portal"
                onClick={closeMobileMenu}
                className="flex items-center justify-center w-full px-5 py-3 text-base font-heading font-semibold text-cta-foreground bg-cta rounded-lg hover:bg-cta/90 transition-all duration-300"
              >
                Client Portal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;