'use client';

import React from 'react';
import { Input } from '@/components/ui/Input';
import { PASSWORD_REQUIREMENTS } from '@/constants/form.constants';
import type { FormData, ValidationErrors } from '@/types/form.types';

interface StepCredentialsProps {
  formData: FormData;
  errors: ValidationErrors;
  onFieldChange: (field: keyof FormData, value: any) => void;
}

export const StepCredentials: React.FC<StepCredentialsProps> = ({
  formData,
  errors,
  onFieldChange
}) => {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Crie sua conta</h2>
      <p className="text-gray-600 mb-8">Configure suas credenciais de acesso</p>
      
      <Input
        label="E-mail"
        type="email"
        value={formData.email}
        onChange={(e) => onFieldChange('email', e.target.value)}
        error={errors.email}
        required
        placeholder="seu.email@exemplo.com"
        autoComplete="email"
      />
      
      <Input
        label="Confirme o e-mail"
        type="email"
        value={formData.emailConfirm}
        onChange={(e) => onFieldChange('emailConfirm', e.target.value)}
        error={errors.emailConfirm}
        required
        placeholder="seu.email@exemplo.com"
        autoComplete="email"
      />
      
      <Input
        label="Senha"
        type="password"
        value={formData.password}
        onChange={(e) => onFieldChange('password', e.target.value)}
        error={errors.password}
        required
        placeholder="Mínimo 8 caracteres"
        autoComplete="new-password"
      />
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700 space-y-1">
        {PASSWORD_REQUIREMENTS.map((req, index) => (
          <p key={index}>• {req}</p>
        ))}
      </div>
      
      <Input
        label="Confirme a senha"
        type="password"
        value={formData.passwordConfirm}
        onChange={(e) => onFieldChange('passwordConfirm', e.target.value)}
        error={errors.passwordConfirm}
        required
        placeholder="Digite a senha novamente"
        autoComplete="new-password"
      />
    </div>
  );
};
