'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { COUNTRY_OPTIONS, YES_NO_OPTIONS } from '@/constants/form.constants';
import type { FormData, ValidationErrors } from '@/types/form.types';

interface StepPersonalDataProps {
  formData: FormData;
  errors: ValidationErrors;
  onFieldChange: (field: keyof FormData, value: any) => void;
}

export const StepPersonalData: React.FC<StepPersonalDataProps> = ({
  formData,
  errors,
  onFieldChange
}) => {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Dados Pessoais</h2>
      <p className="text-gray-600 mb-8">Precisamos conhecer você melhor</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Nome"
          value={formData.firstName}
          onChange={(e) => onFieldChange('firstName', e.target.value)}
          error={errors.firstName}
          required
          placeholder="Seu primeiro nome"
          autoComplete="given-name"
        />
        
        <Input
          label="Sobrenome"
          value={formData.lastName}
          onChange={(e) => onFieldChange('lastName', e.target.value)}
          error={errors.lastName}
          required
          placeholder="Seu sobrenome"
          autoComplete="family-name"
        />
      </div>
      
      <Input
        label="Nome do meio"
        value={formData.middleName}
        onChange={(e) => onFieldChange('middleName', e.target.value)}
        placeholder="Opcional"
        autoComplete="additional-name"
      />
      
      <Select
        label="País/Região"
        value={formData.country}
        onChange={(val) => onFieldChange('country', val)}
        error={errors.country}
        options={COUNTRY_OPTIONS}
        required
      />
      
      <Input
        label="Telefone"
        type="tel"
        value={formData.phone}
        onChange={(e) => onFieldChange('phone', e.target.value)}
        error={errors.phone}
        required
        placeholder="+55 (71) 99999-9999"
        autoComplete="tel"
      />
      
      <Select
        label="País de residência"
        value={formData.residence}
        onChange={(val) => onFieldChange('residence', val)}
        error={errors.residence}
        options={COUNTRY_OPTIONS}
        required
      />
      
      <Select
        label="Você tem autorização para trabalhar no país para o qual está se candidatando?"
        value={formData.workEntitled}
        onChange={(val) => onFieldChange('workEntitled', val)}
        error={errors.workEntitled}
        options={YES_NO_OPTIONS}
        required
      />
      
      <Select
        label="Você já foi funcionário do Grupo Capgemini?"
        value={formData.previousEmployee}
        onChange={(val) => onFieldChange('previousEmployee', val)}
        options={YES_NO_OPTIONS}
      />
    </div>
  );
};
