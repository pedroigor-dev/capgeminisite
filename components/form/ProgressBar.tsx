'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { FORM_STEPS } from '@/constants/form.constants';

interface ProgressBarProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, onStepClick }) => {
  return (
    <div className="w-full mb-12">
      <div className="flex justify-between items-center mb-4">
        {FORM_STEPS.map((step, index) => {
          const StepIcon = step.icon;
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isClickable = onStepClick && index <= currentStep;

          return (
            <div 
              key={step.id} 
              className="flex flex-col items-center relative flex-1"
            >
              <button
                type="button"
                onClick={() => isClickable && onStepClick(index)}
                disabled={!isClickable}
                className={cn(
                  'w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 z-10',
                  isCurrent && 'ring-4 ring-blue-200',
                  isClickable && 'cursor-pointer hover:scale-110',
                  !isClickable && 'cursor-default',
                  index <= currentStep 
                    ? 'bg-gradient-to-br from-[#0070AD] to-[#00324E] text-white shadow-lg shadow-blue-300' 
                    : 'bg-gray-200 text-gray-400'
                )}
                aria-label={`${step.title} - ${step.description}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {isCompleted ? (
                  <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M5 13l4 4L19 7" 
                    />
                  </svg>
                ) : (
                  <StepIcon size={20} />
                )}
              </button>
              <span 
                className={cn(
                  'text-xs mt-2 font-medium transition-colors duration-300 text-center',
                  index <= currentStep ? 'text-[#0070AD]' : 'text-gray-400'
                )}
              >
                {step.title}
              </span>
              <span 
                className={cn(
                  'text-xs mt-0.5 text-center hidden sm:block',
                  index <= currentStep ? 'text-gray-600' : 'text-gray-400'
                )}
              >
                {step.description}
              </span>
              {index < FORM_STEPS.length - 1 && (
                <div className="absolute top-6 left-1/2 w-full h-0.5 -z-0">
                  <div 
                    className={cn(
                      'h-full transition-all duration-500',
                      index < currentStep ? 'bg-gradient-to-r from-[#0070AD] to-[#00324E]' : 'bg-gray-200'
                    )} 
                    style={{ width: '100%' }} 
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
