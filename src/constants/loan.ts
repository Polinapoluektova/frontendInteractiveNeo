import type { LoanFormValues } from '../types/loan';

export const LOAN_LIMITS = {
  sliderMin: 150000,
  sliderMax: 600000,
  sliderStep: 5000,
  initialAmount: 150000,
  minAge: 18,
} as const;

export const TERM_OPTIONS = [6, 12, 18, 24] as const;

export const INITIAL_FORM_VALUES: LoanFormValues = {
  amount: LOAN_LIMITS.initialAmount,
  term: TERM_OPTIONS[0],
  lastName: '',
  firstName: '',
  middleName: '',
  email: '',
  birthdate: '',
  passportSeries: '',
  passportNumber: '',
};

export const NAV_LINKS = [
  { label: 'Credit card', href: '#about-card' },
  { label: 'Product', href: '#features' },
  { label: 'Account', href: '#how-to-get' },
  { label: 'Resources', href: '#faq' },
] as const;

export const FOOTER_LINKS = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
] as const;
