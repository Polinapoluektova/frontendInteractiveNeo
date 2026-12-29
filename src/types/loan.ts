export interface LoanStatementRequest {
  amount: number;
  term: number;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthdate: string;
  passportSeries: string;
  passportNumber: string;
  email: string;
}

export interface LoanOffer {
  statementId: string;
  requestedAmount: number;
  totalAmount: number;
  term: number;
  monthlyPayment: number;
  rate: number;
  isInsuranceEnabled: boolean;
  isSalaryClient: boolean;
}

export interface LoanFormValues {
  amount: number;
  term: number;
  lastName: string;
  firstName: string;
  middleName: string;
  email: string;
  birthdate: string;
  passportSeries: string;
  passportNumber: string;
}

export type LoanFormField = keyof LoanFormValues;

export type LoanFormErrors = Partial<Record<LoanFormField, string>>;

export type ApplicationStep = 'form' | 'offers' | 'message';

export interface StatusMessage {
  title: string;
  text: string;
}
