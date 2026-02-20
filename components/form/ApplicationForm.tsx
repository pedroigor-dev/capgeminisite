'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import '@/app/loader.css';
import '@/app/fade.css';
import '@/app/loadingSpinner.css';
import '@/app/typewriter.css';
import { ProgressBar } from '@/components/form/ProgressBar';
import { StepCredentials } from '@/components/form/steps/StepCredentials';
import { StepPersonalData } from '@/components/form/steps/StepPersonalData';
import { StepDocuments } from '@/components/form/steps/StepDocuments';
import { StepFinalization } from '@/components/form/steps/StepFinalization';
import { useFormState } from '@/hooks/useFormState';
import { useStepNavigation } from '@/hooks/useStepNavigation';
import { JOB_INFO } from '@/constants/form.constants';
import type { FormData } from '@/types/form.types';

const CinematicMessage: React.FC<{ message: string }> = ({ message }) => {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone]           = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const CHAR_SPEED = 38;

  useEffect(() => {
    setDisplayed('');
    setDone(false);

    let index = 0;

    const type = () => {
      index += 1;
      setDisplayed(message.slice(0, index));

      if (index < message.length) {
        const ch = message[index - 1];
        const delay = (ch === ',' || ch === '.' || ch === '!') ? CHAR_SPEED * 5 : CHAR_SPEED;
        timerRef.current = setTimeout(type, delay);
      } else {
        setDone(true);
      }
    };

    timerRef.current = setTimeout(type, 400);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [message]);

  return (
    <div className="typewriter-wrap">
      <div className="typewriter-line" />

      <div className="typewriter-glow" />

      <div className="typewriter-text-block">
        <span>{displayed}</span>
        <span
          className="typewriter-caret"
          style={{ animationPlayState: done ? 'paused' : 'running', opacity: done ? 1 : undefined }}
        />
      </div>
    </div>
  );
};

const ApplicationForm: React.FC = () => {
  const [showFinalLoading, setShowFinalLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Aguarde enquanto enviamos seus dados para a central...');
  const loaderRef = useRef<HTMLDivElement>(null);
  const { formData, errors, updateField, validateStep, setErrors } = useFormState();
  const { currentStep, nextStep, prevStep, isFirstStep, isLastStep } = useStepNavigation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (loaderRef.current) {
        loaderRef.current.classList.add('loader--active');
        setTimeout(() => {
          loaderRef.current?.classList.remove('loader--active');
          nextStep();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 900);
      } else {
        nextStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePrevStep = () => {
    if (loaderRef.current) {
      loaderRef.current.classList.add('loader--active');
      setTimeout(() => {
        loaderRef.current?.classList.remove('loader--active');
        prevStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 900);
    } else {
      prevStep();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    setShowFinalLoading(true);
    setLoadingMessage('Aguarde enquanto enviamos seus dados para a central...');

    const formDiv = document.querySelector('.main-form-fade');
    if (formDiv) formDiv.classList.add('fade-out');

    setTimeout(() => {
      const bg = document.getElementById('loadingFadeBg');
      if (bg) bg.classList.add('show');
    }, 50);

    setTimeout(() => {
      setLoadingMessage('Quase lá...');
    }, 5000);

    setTimeout(() => {
      setLoadingMessage('Parabéns, seu currículo acabou de chegar com sucesso! Obrigado por se candidatar à Capgemini!');
    }, 9000);

    setTimeout(() => {
      setShowFinalLoading(false);
      setIsSubmitting(false);
      if (formDiv) formDiv.classList.remove('fade-out');
    }, 18000);
  };

  const renderStepContent = () => {
    const stepProps = { formData, errors, onFieldChange: updateField };
    switch (currentStep) {
      case 0: return <StepCredentials {...stepProps} />;
      case 1: return <StepPersonalData {...stepProps} />;
      case 2: return <StepDocuments {...stepProps} />;
      case 3: return <StepFinalization {...stepProps} />;
      default: return null;
    }
  };

  return (
    <>
      <div ref={loaderRef} className="loader">
        <div className="loader__icon">
          <svg version="1.1" id="loader-1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="40px" height="40px" viewBox="0 0 40 40" xmlSpace="preserve">
            <path opacity="0.2" fill="#fff" d="M20.201,5.169c-8.254,0-14.946,6.692-14.946,14.946c0,8.255,6.692,14.946,14.946,14.946s14.946-6.691,14.946-14.946C35.146,11.861,28.455,5.169,20.201,5.169z M20.201,31.749c-6.425,0-11.634-5.208-11.634-11.634c0-6.425,5.209-11.634,11.634-11.634c6.425,0,11.633,5.209,11.633,11.634C31.834,26.541,26.626,31.749,20.201,31.749z"/>
            <path fill="#fff" d="M26.013,10.047l1.654-2.866c-2.198-1.272-4.743-2.012-7.466-2.012h0v3.312h0C22.32,8.481,24.301,9.057,26.013,10.047z">
              <animateTransform attributeType="xml" attributeName="transform" type="rotate" from="0 20 20" to="360 20 20" dur="0.5s" repeatCount="indefinite"/>
            </path>
          </svg>
        </div>
        {[1,2,3,4,5].map(i => (
          <div key={i} className="loader__tile" style={{top: `${(i-1)*20}%`, transitionDelay: `${(i-1)*0.2}s`}} />
        ))}
      </div>

      {showFinalLoading && (
        <div
          className="fixed inset-0 z-[99999] flex flex-col items-center loading-fade-bg"
          id="loadingFadeBg"
        >
          <div className="loading-spinner-container mb-14" style={{marginBottom: '40px', marginTop: '-20px'}}>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <CinematicMessage message={loadingMessage} />

          <p className="typewriter-sub">
            Curiosidade: A Capgemini tem uma divisão chamada Sogeti, que é quase uma empresa separada dentro da empresa, focada em testes e qualidade de software.
          </p>
        </div>
      )}

      <div className="w-full max-w-4xl mx-auto main-form-fade transition-all duration-700">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Image src="/capgeminiLogo1.png" alt="Capgemini Logo" width={320} height={120} style={{objectFit: 'contain'}} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#0070AD] to-[#00324E] bg-clip-text text-transparent mb-5">
            {JOB_INFO.company} Careers
          </h1>
          <p className="text-xl text-gray-700 font-medium">{JOB_INFO.title}</p>
          <p className="text-sm text-gray-500 mt-2">Código da vaga: {JOB_INFO.code}</p>
        </header>

        <main className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-100 p-10 transform hover:shadow-3xl transition-all duration-300">
          <ProgressBar currentStep={currentStep} />
          <form
            onSubmit={(e) => e.preventDefault()}
            className="min-h-[500px]"
            aria-label="Formulário de candidatura"
          >
            {renderStepContent()}
          </form>

          <nav className="flex justify-between mt-12 pt-8 border-t border-gray-200">
            <Button onClick={handlePrevStep} disabled={isFirstStep} variant="secondary" aria-label="Voltar para a etapa anterior">
              <ChevronLeft size={20} />
              Voltar
            </Button>
            <Button onClick={isLastStep ? handleSubmit : handleNextStep} isLoading={isSubmitting} aria-label={isLastStep ? 'Enviar candidatura' : 'Próxima etapa'}>
              {isLastStep ? 'Enviar candidatura' : 'Próximo'}
              <ChevronRight size={20} />
            </Button>
          </nav>
        </main>

        <footer className="text-center mt-8 text-sm text-gray-500">
          <p>
            Já possui uma conta?{' '}
            <a href="/login" className="text-[#0070AD] hover:underline font-medium transition-colors">
              Faça login
            </a>
          </p>
          <p className="mt-2 text-xs">© 2026 Capgemini. Todos os direitos reservados.</p>
        </footer>
      </div>
    </>
  );
};

export default ApplicationForm;