'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  department: string;
  subject: string;
  message: string;
  preferredContact: string;
  urgency: string;
}

interface FormErrors {
  [key: string]: string;
}

interface ContactFormSectionProps {
  className?: string;
}

const ContactFormSection = ({ className = '' }: ContactFormSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    department: 'general',
    subject: '',
    message: '',
    preferredContact: 'email',
    urgency: 'normal'
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const departments = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'sales', label: 'Sales & New Business' },
    { value: 'support', label: 'Customer Support' },
    { value: 'operations', label: 'Operations & Tracking' },
    { value: 'billing', label: 'Billing & Accounts' },
    { value: 'partnerships', label: 'Strategic Partnerships' }
  ];

  const urgencyLevels = [
    { value: 'low', label: 'Low - General Question' },
    { value: 'normal', label: 'Normal - Standard Inquiry' },
    { value: 'high', label: 'High - Time-Sensitive' },
    { value: 'urgent', label: 'Urgent - Immediate Attention' }
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      department: 'general',
      subject: '',
      message: '',
      preferredContact: 'email',
      urgency: 'normal'
    });

    setTimeout(() => {
      setSubmitSuccess(false);
    }, 5000);
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-20 bg-background ${className}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-2xl p-8 shadow-card">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-3/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="grid grid-cols-2 gap-4">
                <div className="h-12 bg-muted rounded" />
                <div className="h-12 bg-muted rounded" />
              </div>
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
            Send Us a Message
          </h2>
          <p className="text-lg text-muted-foreground">
            Fill out the form below and our team will respond within 2 hours during business hours.
          </p>
        </div>

        {submitSuccess && (
          <div className="mb-8 bg-success/10 border border-success rounded-xl p-6 flex items-start space-x-4">
            <Icon name="CheckCircleIcon" size={24} className="text-success flex-shrink-0" />
            <div>
              <h3 className="text-lg font-heading font-semibold text-success mb-1">
                Message Sent Successfully!
              </h3>
              <p className="text-sm text-muted-foreground">
                Thank you for contacting Precision Logistics. A member of our team will reach out to you shortly.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 lg:p-8 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                First Name <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.firstName ? 'border-error' : 'border-input'
                } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200`}
                placeholder="John"
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-error flex items-center space-x-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  <span>{errors.firstName}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                Last Name <span className="text-error">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.lastName ? 'border-error' : 'border-input'
                } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200`}
                placeholder="Doe"
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-error flex items-center space-x-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  <span>{errors.lastName}</span>
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address <span className="text-error">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.email ? 'border-error' : 'border-input'
                } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200`}
                placeholder="john.doe@company.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-error flex items-center space-x-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Phone Number <span className="text-error">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.phone ? 'border-error' : 'border-input'
                } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200`}
                placeholder="+1 (555) 123-4567"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-error flex items-center space-x-1">
                  <Icon name="ExclamationCircleIcon" size={14} />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
              Company Name (Optional)
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
              placeholder="Your Company Inc."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-foreground mb-2">
                Department
              </label>
              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
              >
                {departments.map(dept => (
                  <option key={dept.value} value={dept.value}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="urgency" className="block text-sm font-medium text-foreground mb-2">
                Urgency Level
              </label>
              <select
                id="urgency"
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
              >
                {urgencyLevels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
              Subject <span className="text-error">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.subject ? 'border-error' : 'border-input'
              } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200`}
              placeholder="Brief description of your inquiry"
            />
            {errors.subject && (
              <p className="mt-1 text-sm text-error flex items-center space-x-1">
                <Icon name="ExclamationCircleIcon" size={14} />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>

          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Message <span className="text-error">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className={`w-full px-4 py-3 rounded-lg border ${
                errors.message ? 'border-error' : 'border-input'
              } bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200 resize-none`}
              placeholder="Please provide details about your inquiry..."
            />
            {errors.message && (
              <p className="mt-1 text-sm text-error flex items-center space-x-1">
                <Icon name="ExclamationCircleIcon" size={14} />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-foreground mb-3">
              Preferred Contact Method
            </label>
            <div className="flex flex-wrap gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredContact"
                  value="email"
                  checked={formData.preferredContact === 'email'}
                  onChange={handleChange}
                  className="w-4 h-4 text-secondary focus:ring-2 focus:ring-ring"
                />
                <span className="text-sm text-foreground">Email</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredContact"
                  value="phone"
                  checked={formData.preferredContact === 'phone'}
                  onChange={handleChange}
                  className="w-4 h-4 text-secondary focus:ring-2 focus:ring-ring"
                />
                <span className="text-sm text-foreground">Phone</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="preferredContact"
                  value="either"
                  checked={formData.preferredContact === 'either'}
                  onChange={handleChange}
                  className="w-4 h-4 text-secondary focus:ring-2 focus:ring-ring"
                />
                <span className="text-sm text-foreground">Either</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 px-6 bg-cta text-cta-foreground rounded-lg font-heading font-semibold text-lg hover:bg-cta/90 transition-all duration-300 hover:shadow-interactive disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <Icon name="PaperAirplaneIcon" size={20} />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactFormSection;