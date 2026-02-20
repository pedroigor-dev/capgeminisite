'use client';

import React from 'react';
import { Select } from '@/components/ui/Select';
import { IDENTIFICATION_OPTIONS, YES_NO_OPTIONS, COUNTRY_OPTIONS } from '@/constants/form.constants';
import type { FormData, ValidationErrors } from '@/types/form.types';

interface StepFinalizationProps {
  formData: FormData;
  errors: ValidationErrors;
  onFieldChange: (field: keyof FormData, value: any) => void;
}

export const StepFinalization: React.FC<StepFinalizationProps> = ({
  formData,
  errors,
  onFieldChange
}) => {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Quase lá!</h2>
      <p className="text-gray-600 mb-8">Revise suas informações e finalize</p>
      
      <Select
        label="Como você se identifica?"
        value={formData.identification}
        onChange={(val) => onFieldChange('identification', val)}
        options={IDENTIFICATION_OPTIONS}
      />
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
        <p className="text-sm text-gray-700 leading-relaxed">
          <strong>Política de Privacidade:</strong> A Capgemini está processando seus dados pessoais 
          para criar um perfil em nossa plataforma de recrutamento e gerenciar suas candidaturas. 
          Para mais informações sobre como os dados são processados e para saber como exercer seus 
          direitos, consulte nossa Política de Privacidade.
        </p>
      </div>
      
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-6">
        <p className="text-sm text-gray-700 leading-relaxed">
          <strong>Seus Direitos:</strong> Valorizamos seu potencial e desejamos encontrar a melhor 
          posição para você. Se você não deseja que seus dados sejam processados, pode excluir seu 
          perfil a qualquer momento nas configurações de perfil ou entrar em contato com a equipe 
          local de Proteção de Dados.
        </p>
      </div>
      
      <div className="border-t border-gray-200 pt-6">
        <h3 className="font-semibold text-gray-800 mb-4">Métodos de contato preferidos</h3>
        <p className="text-sm text-gray-600 mb-4">
          Por padrão, entraremos em contato via e-mail ou telefone. Você gostaria de usar outro 
          método durante o processo de recrutamento?
        </p>
        
        <Select
          label="Aceita contato via WhatsApp?"
          value={formData.contactWhatsApp}
          onChange={(val) => onFieldChange('contactWhatsApp', val)}
          options={YES_NO_OPTIONS}
        />
        
        <Select
          label="País de aplicação"
          value={formData.applicationCountry}
          onChange={(val) => onFieldChange('applicationCountry', val)}
          error={errors.applicationCountry}
          options={COUNTRY_OPTIONS}
          required
        />
      </div>
      
      <div className="mt-6 space-y-3 pt-6 border-t border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Preferências de comunicação</h3>
        
        <label className="flex items-start space-x-3 cursor-pointer group">
          <input 
            type="checkbox" 
            checked={formData.jobNotifications}
            onChange={(e) => onFieldChange('jobNotifications', e.target.checked)}
            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
            Aceito receber notificações sobre novas vagas para as quais me inscrevi
          </span>
        </label>
        
        <label className="flex items-start space-x-3 cursor-pointer group">
          <input 
            type="checkbox"
            checked={formData.communicationConsent}
            onChange={(e) => onFieldChange('communicationConsent', e.target.checked)}
            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
          />
          <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
            Aceito que o Grupo Capgemini compartilhe comunicações sobre eventos de recrutamento 
            e webinars comigo por e-mail
          </span>
        </label>
      </div>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-gray-700 mt-6">
        <p className="font-medium mb-2">⚠️ Importante:</p>
        <p>
          Ao clicar em "Enviar candidatura", você concorda com os termos acima e confirma que 
          todas as informações fornecidas são verdadeiras e precisas.
        </p>
      </div>
    </div>
  );
};
