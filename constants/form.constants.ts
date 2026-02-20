import { Mail, User, FileText, Check } from 'lucide-react';
import type { Step, SelectOption } from '@/types/form.types';

export const FORM_STEPS: Step[] = [
  { 
    id: 0, 
    title: 'Credenciais', 
    icon: Mail,
    description: 'Informações de acesso'
  },
  { 
    id: 1, 
    title: 'Dados Pessoais', 
    icon: User,
    description: 'Suas informações básicas'
  },
  { 
    id: 2, 
    title: 'Documentos', 
    icon: FileText,
    description: 'Envie seus arquivos'
  },
  { 
    id: 3, 
    title: 'Finalização', 
    icon: Check,
    description: 'Revise e envie'
  }
];

export const COUNTRY_OPTIONS: SelectOption[] = [
  { value: '', label: '- Selecione -' },
  { value: 'BR', label: 'Brasil' },
  { value: 'US', label: 'Estados Unidos' },
  { value: 'PT', label: 'Portugal' },
  { value: 'UK', label: 'Reino Unido' },
  { value: 'FR', label: 'França' },
  { value: 'DE', label: 'Alemanha' },
  { value: 'ES', label: 'Espanha' },
  { value: 'IT', label: 'Itália' },
];

export const YES_NO_OPTIONS: SelectOption[] = [
  { value: '', label: 'Nenhuma seleção' },
  { value: 'yes', label: 'Sim' },
  { value: 'no', label: 'Não' },
];

export const IDENTIFICATION_OPTIONS: SelectOption[] = [
  { value: '', label: 'Nenhuma seleção' },
  { value: 'male', label: 'Masculino' },
  { value: 'female', label: 'Feminino' },
  { value: 'non-binary', label: 'Não-binário' },
  { value: 'other', label: 'Outro' },
  { value: 'prefer-not', label: 'Prefiro não dizer' },
];

export const ACCEPTED_FILE_TYPES = {
  resume: '.pdf,.doc,.docx',
  image: '.jpg,.jpeg,.png,.gif,.webp'
};

export const PASSWORD_REQUIREMENTS = [
  'Mínimo de 8 caracteres',
  'Máximo de 18 caracteres',
  'Pelo menos uma letra maiúscula e minúscula',
  'Pelo menos um número ou caractere especial',
  'Não pode conter espaços ou caracteres unicode'
];

export const JOB_INFO = {
  title: 'Full Stack Engineer (Java + Angular)',
  code: '408831',
  company: 'Capgemini'
};
