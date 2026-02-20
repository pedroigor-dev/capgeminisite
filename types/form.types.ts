export interface FormData {
  email: string;
  emailConfirm: string;
  password: string;
  passwordConfirm: string;
  firstName: string;
  middleName: string;
  lastName: string;
  country: string;
  phone: string;
  residence: string;
  workEntitled: string;
  previousEmployee: string;
  disabilityConsent: string;
  genderConsent: string;
  identification: string;
  contactWhatsApp: string;
  applicationCountry: string;
  jobNotifications: boolean;
  communicationConsent: boolean;
  resume: File | null;
  coverLetter: File | null;
}

export interface Step {
  id: number;
  title: string;
  icon: any;
  description: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface SelectOption {
  value: string;
  label: string;
}
