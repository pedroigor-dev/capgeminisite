'use client';

import { useState, useCallback } from 'react';
import { FORM_STEPS } from '@/constants/form.constants';

export const useStepNavigation = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, FORM_STEPS.length - 1));
  }, []);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const goToStep = useCallback((step: number) => {
    if (step >= 0 && step < FORM_STEPS.length) {
      setCurrentStep(step);
    }
  }, []);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === FORM_STEPS.length - 1;
  const progress = ((currentStep + 1) / FORM_STEPS.length) * 100;

  return {
    currentStep,
    nextStep,
    prevStep,
    goToStep,
    isFirstStep,
    isLastStep,
    progress,
    totalSteps: FORM_STEPS.length
  };
};
