'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  alt: string;
  videoUrl?: string;
}

interface TestimonialsSectionProps {
  className?: string;
}

const TestimonialsSection = ({ className = '' }: TestimonialsSectionProps) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'James Anderson',
    position: 'VP of Operations',
    company: 'TechManufacturing Inc.',
    content: 'Precision Logistics transformed our supply chain operations. Their real-time tracking and proactive communication have eliminated the uncertainty that plagued our previous logistics partnerships. We\'ve seen a 40% reduction in delivery delays and our customers are noticing the difference.',
    rating: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c14f7bbc-1763295583777.png",
    alt: 'Professional Caucasian man in dark suit with confident smile in corporate office',
    videoUrl: 'https://example.com/testimonial-1'
  },
  {
    id: 2,
    name: 'Maria Rodriguez',
    position: 'Supply Chain Director',
    company: 'Global Electronics Corp',
    content: 'What sets Precision Logistics apart is their partnership approach. They don\'t just move our products—they understand our business challenges and provide strategic solutions. Their technology integration with our systems has streamlined our entire fulfillment process.',
    rating: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f225624a-1763293838525.png",
    alt: 'Professional Hispanic woman with long dark hair in business attire with warm smile',
    videoUrl: 'https://example.com/testimonial-2'
  },
  {
    id: 3,
    name: 'Robert Chen',
    position: 'Logistics Manager',
    company: 'Industrial Solutions Ltd',
    content: 'The transparency and reliability we get from Precision Logistics is unmatched. Their 99.8% on-time delivery rate isn\'t just a statistic—it\'s a reality we experience every day. They\'ve become an extension of our team, and we trust them completely with our most critical shipments.',
    rating: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd81bcbd-1763299899173.png",
    alt: 'Professional Asian man in navy suit with confident expression in modern office',
    videoUrl: 'https://example.com/testimonial-3'
  },
  {
    id: 4,
    name: 'Sarah Thompson',
    position: 'COO',
    company: 'Precision Manufacturing',
    content: 'Switching to Precision Logistics was one of the best decisions we\'ve made. Their customer service is exceptional, and their ability to handle complex international shipments with ease has opened new markets for us. They truly understand the logistics challenges manufacturers face.',
    rating: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b5600450-1763294005133.png",
    alt: 'Professional Caucasian woman with blonde hair in white blouse with friendly smile',
    videoUrl: 'https://example.com/testimonial-4'
  }];


  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className={`py-20 lg:py-28 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary/10 text-secondary text-sm font-heading font-semibold rounded-full mb-4">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-primary mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it—hear directly from the businesses that rely on Precision Logistics for their supply chain success.
          </p>
        </div>

        <div className="relative">
          <div className="bg-card rounded-2xl shadow-elevated overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
              <div className="relative">
                <div className="relative rounded-xl overflow-hidden h-96 lg:h-full">
                  <AppImage
                    src={testimonials[activeTestimonial].image}
                    alt={testimonials[activeTestimonial].alt}
                    className="w-full h-full object-cover" />

                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  
                  {testimonials[activeTestimonial].videoUrl &&
                  <button className="absolute inset-0 flex items-center justify-center group">
                      <div className="w-20 h-20 bg-cta rounded-full flex items-center justify-center shadow-interactive group-hover:scale-110 transition-transform duration-300">
                        <Icon name="PlayIcon" size={32} className="text-cta-foreground ml-1" />
                      </div>
                    </button>
                  }
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-1">
                      {testimonials[activeTestimonial].name}
                    </h3>
                    <p className="text-primary-foreground/80 text-sm">
                      {testimonials[activeTestimonial].position}
                    </p>
                    <p className="text-accent font-heading font-semibold text-sm">
                      {testimonials[activeTestimonial].company}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <div className="mb-6">
                  <Icon name="ChatBubbleLeftRightIcon" size={48} className="text-accent mb-4" />
                  <div className="flex space-x-1 mb-4">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, index) =>
                    <svg key={index} className="w-6 h-6 text-accent fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    )}
                  </div>
                </div>

                <blockquote className="text-lg text-primary leading-relaxed mb-8">
                  "{testimonials[activeTestimonial].content}"
                </blockquote>

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div className="flex space-x-2">
                    {testimonials.map((_, index) =>
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeTestimonial ?
                      'bg-accent w-8' : 'bg-border hover:bg-muted-foreground'}`
                      }
                      aria-label={`Go to testimonial ${index + 1}`} />

                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={prevTestimonial}
                      className="p-2 bg-muted text-primary rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-colors duration-200"
                      aria-label="Previous testimonial">

                      <Icon name="ChevronLeftIcon" size={20} />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="p-2 bg-muted text-primary rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-colors duration-200"
                      aria-label="Next testimonial">

                      <Icon name="ChevronRightIcon" size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 text-center shadow-card">
              <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="StarIcon" size={24} className="text-success" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary mb-2">4.9/5.0</p>
              <p className="text-muted-foreground text-sm">Average Client Rating</p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center shadow-card">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="UserGroupIcon" size={24} className="text-secondary" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary mb-2">500+</p>
              <p className="text-muted-foreground text-sm">Satisfied Clients</p>
            </div>

            <div className="bg-card rounded-xl p-6 text-center shadow-card">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="TrophyIcon" size={24} className="text-accent" />
              </div>
              <p className="text-3xl font-heading font-bold text-primary mb-2">98%</p>
              <p className="text-muted-foreground text-sm">Client Retention Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;