'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

interface ProcessFlowProps {
  steps: ProcessStep[];
}

const ProcessFlow = ({ steps }: ProcessFlowProps) => {
  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6 lg:p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-heading font-bold text-primary mb-3">
          Our Process
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A streamlined approach to delivering exceptional logistics solutions with transparency at every step
        </p>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              <button
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                className="w-full group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`relative w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                    activeStep === step.id
                      ? 'bg-secondary shadow-interactive scale-110'
                      : 'bg-muted group-hover:bg-secondary/20 group-hover:scale-105'
                  }`}>
                    <Icon
                      name={step.icon as any}
                      size={28}
                      className={`transition-colors duration-300 ${
                        activeStep === step.id ? 'text-secondary-foreground' : 'text-primary'
                      }`}
                    />
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </span>
                  </div>

                  <h3 className={`text-base font-heading font-semibold mb-2 transition-colors duration-300 ${
                    activeStep === step.id ? 'text-secondary' : 'text-primary'
                  }`}>
                    {step.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </button>

              {activeStep === step.id && (
                <div className="mt-4 p-4 bg-muted/50 rounded-lg animate-in fade-in slide-in-from-top-2 duration-300">
                  <h4 className="text-sm font-heading font-semibold text-primary mb-3">
                    Detailed Methodology:
                  </h4>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <Icon name="CheckCircleIcon" size={16} className="text-success mt-0.5 flex-shrink-0" />
                        <span className="text-xs text-text-secondary">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProcessFlow;