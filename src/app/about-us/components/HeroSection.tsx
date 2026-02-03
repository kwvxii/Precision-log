import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  return (
    <section className={`relative bg-primary text-primary-foreground overflow-hidden ${className}`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-transparent to-accent" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/20 rounded-full">
              <span className="text-accent text-sm font-heading font-semibold">EST. 2004</span>
              <span className="text-primary-foreground/60 text-sm">•</span>
              <span className="text-primary-foreground/80 text-sm">20+ Years of Excellence</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight">
              Building Trust Through
              <span className="block text-accent mt-2">Precision & Partnership</span>
            </h1>
            
            <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-xl">
              From a single warehouse to a global logistics network, we've spent two decades perfecting the art of reliable supply chain management. Our story is built on transparency, innovation, and unwavering commitment to our clients' success.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-heading font-bold text-accent">20+</span>
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Years of</p>
                  <p className="font-heading font-semibold">Experience</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-heading font-bold text-secondary">500+</span>
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Trusted</p>
                  <p className="font-heading font-semibold">Partners</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-heading font-bold text-success">99.8%</span>
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">On-Time</p>
                  <p className="font-heading font-semibold">Delivery</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_135ea089a-1764637482598.png"
                alt="Modern warehouse facility with organized inventory shelves and efficient logistics operations"
                className="w-full h-[400px] lg:h-[500px] object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elevated max-w-xs">
              <p className="text-sm text-muted-foreground mb-2">Client Satisfaction</p>
              <div className="flex items-end space-x-2">
                <span className="text-4xl font-heading font-bold text-primary">4.9</span>
                <span className="text-lg text-muted-foreground mb-1">/5.0</span>
              </div>
              <div className="flex space-x-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) =>
                <svg key={star} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;