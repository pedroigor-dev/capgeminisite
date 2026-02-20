'use client';

import { useState, useCallback } from 'react';
import type { FormData, ValidationErrors } from '@/types/form.types';

const INITIAL_FORM_DATA: FormData = {
  email: '',
  emailConfirm: '',
  password: '',
  passwordConfirm: '',
  firstName: '',
  middleName: '',
  lastName: '',
  country: '',
  phone: '',
  residence: '',
  workEntitled: '',
  previousEmployee: '',
  disabilityConsent: '',
  genderConsent: '',
  identification: '',
  contactWhatsApp: '',
  applicationCountry: '',
  jobNotifications: false,
  communicationConsent: false,
  resume: null,
  coverLetter: null
};

export const useFormState = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<ValidationErrors>({});

  const updateField = useCallback((field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  }, [errors]);

  const updateMultipleFields = useCallback((fields: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
  }, []);

  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  }, []);

  const validateField = useCallback((field: keyof FormData, value: any): string | null => {
    switch (field) {
      case 'email':
        if (!value) return 'E-mail é obrigatório';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'E-mail inválido';
        return null;
      
      case 'emailConfirm':
        if (value !== formData.email) return 'Os e-mails não coincidem';
        return null;
      
      case 'password':
        if (!value) return 'Senha é obrigatória';
        if (value.length < 8) return 'Senha deve ter no mínimo 8 caracteres';
        if (value.length > 18) return 'Senha deve ter no máximo 18 caracteres';
        if (!/(?=.*[a-z])(?=.*[A-Z])/.test(value)) return 'Senha deve conter letras maiúsculas e minúsculas';
        if (!/(?=.*\d)|(?=.*[@$!%*?&])/.test(value)) return 'Senha deve conter números ou caracteres especiais';
        if (/\s/.test(value)) return 'Senha não pode conter espaços';
        return null;
      
      case 'passwordConfirm':
        if (value !== formData.password) return 'As senhas não coincidem';
        return null;
      
      case 'firstName':
      case 'lastName':
        if (!value || value.trim() === '') return 'Este campo é obrigatório';
        return null;
      
      case 'phone':
        if (!value) return 'Telefone é obrigatório';
        return null;
      
      default:
        return null;
    }
  }, [formData]);

  const validateStep = useCallback((step: number): boolean => {
    const newErrors: ValidationErrors = {};
    let isValid = true;

    switch (step) {
      case 0: 
        ['email', 'emailConfirm', 'password', 'passwordConfirm'].forEach(field => {
          const error = validateField(field as keyof FormData, formData[field as keyof FormData]);
          if (error) {
            newErrors[field] = error;
            isValid = false;
          }
        });
        break;
      
      case 1: 
        ['firstName', 'lastName', 'country', 'phone', 'residence', 'workEntitled'].forEach(field => {
          const value = formData[field as keyof FormData];
          if (!value || (typeof value === 'string' && value.trim() === '')) {
            newErrors[field] = 'Este campo é obrigatório';
            isValid = false;
          }
        });
        break;
      
      case 2: 
        if (!formData.resume) {
          newErrors.resume = 'Currículo é obrigatório';
          isValid = false;
        }
        break;
      
      case 3: 
        if (!formData.applicationCountry) {
          newErrors.applicationCountry = 'País de aplicação é obrigatório';
          isValid = false;
        }
        break;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData, validateField]);

  return {
    formData,
    errors,
    updateField,
    updateMultipleFields,
    resetForm,
    validateStep,
    setErrors
  };
};
