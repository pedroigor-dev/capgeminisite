'use client';

import React from 'react';
import { FileUpload } from '@/components/ui/FileUpload';
import { ACCEPTED_FILE_TYPES } from '@/constants/form.constants';
import type { FormData, ValidationErrors } from '@/types/form.types';

interface StepDocumentsProps {
  formData: FormData;
  errors: ValidationErrors;
  onFieldChange: (field: keyof FormData, value: any) => void;
}

export const StepDocuments: React.FC<StepDocumentsProps> = ({
  formData,
  errors,
  onFieldChange
}) => {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Documentos</h2>
      <p className="text-gray-600 mb-8">Envie seu currículo e carta de apresentação</p>
      
      <FileUpload
        label="Currículo"
        onChange={(file) => onFieldChange('resume', file)}
        error={errors.resume}
        accept={ACCEPTED_FILE_TYPES.resume}
        required
        maxSize={5 * 1024 * 1024} // 5MB
      />
      
      <FileUpload
        label="Carta de apresentação (opcional)"
        onChange={(file) => onFieldChange('coverLetter', file)}
        accept={ACCEPTED_FILE_TYPES.resume}
        maxSize={5 * 1024 * 1024} // 5MB
      />
      
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-sm text-gray-600">
        <p className="font-medium mb-2">Tipos de arquivo aceitos:</p>
        <p>DOCX, PDF, imagens (MSG, PPT e XLS não são aceitos)</p>
        <p className="mt-2 text-xs">Tamanho máximo por arquivo: 5MB</p>
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700 mt-4">
        <p className="font-medium mb-2">📋 Dicas para seu currículo:</p>
        <ul className="space-y-1 list-disc list-inside">
          <li>Mantenha o arquivo atualizado com suas experiências mais recentes</li>
          <li>Destaque suas habilidades técnicas relevantes para a vaga</li>
          <li>Use um formato limpo e profissional</li>
          <li>Evite arquivos muito grandes ou com muitas imagens</li>
        </ul>
      </div>
    </div>
  );
};
