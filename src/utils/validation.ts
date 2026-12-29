import { LOAN_LIMITS, TERM_OPTIONS } from '../constants/loan';
import type { LoanFormErrors, LoanFormValues } from '../types/loan';
import { formatMoney } from './format';

const LATIN_NAME_RE = /^[A-Za-z]{2,30}$/;
const DIGITS_4_RE = /^\d{4}$/;
const DIGITS_6_RE = /^\d{6}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export type ValidationResult = string | true;

/** Amount: required number in the range 150 000 – 600 000 ₽. */
export function validateAmount(value: number): ValidationResult {
  if (!Number.isFinite(value) || value <= 0) {
    return 'Enter the loan amount';
  }

  if (value < LOAN_LIMITS.sliderMin) {
    return `The minimum loan amount is ${formatMoney(LOAN_LIMITS.sliderMin)}`;
  }

  if (value > LOAN_LIMITS.sliderMax) {
    return `The maximum loan amount is ${formatMoney(LOAN_LIMITS.sliderMax)}`;
  }

  return true;
}

export function validateTerm(value: number): ValidationResult {
  if ((TERM_OPTIONS as readonly number[]).includes(value)) {
    return true;
  }

  return `Choose a term between ${TERM_OPTIONS[0]} and ${TERM_OPTIONS[TERM_OPTIONS.length - 1]} months`;
}

function validateRequiredLatinName(value: string, fieldLabel: string): ValidationResult {
  const name = value.trim();

  if (!name) {
    return `Enter your ${fieldLabel}`;
  }

  if (!LATIN_NAME_RE.test(name)) {
    return 'Use Latin letters only (2–30 characters)';
  }

  return true;
}

export function validateLastName(value: string): ValidationResult {
  return validateRequiredLatinName(value, 'last name');
}

export function validateFirstName(value: string): ValidationResult {
  return validateRequiredLatinName(value, 'first name');
}

/** Middle name is optional; if present it must be Latin, 2–30 characters. */
export function validateMiddleName(value: string): ValidationResult {
  if (!value.trim()) {
    return true;
  }

  return validateRequiredLatinName(value, 'middle name');
}

export function validateEmail(value: string): ValidationResult {
  const email = value.trim();

  if (!email) {
    return 'Enter your email';
  }

  if (!EMAIL_RE.test(email)) {
    return 'Enter a valid email address';
  }

  return true;
}

/** Birthdate: valid calendar date in the past, borrower must be at least 18. */
export function validateBirthdate(value: string, now: Date = new Date()): ValidationResult {
  if (!value) {
    return 'Select your date of birth';
  }

  if (!ISO_DATE_RE.test(value)) {
    return 'Enter a valid date of birth';
  }

  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return 'Enter a valid date of birth';
  }

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (parsed.getTime() >= today.getTime()) {
    return 'The date of birth must be in the past';
  }

  const adultDate = new Date(year + LOAN_LIMITS.minAge, month - 1, day);
  if (adultDate.getTime() > today.getTime()) {
    return `The borrower must be at least ${LOAN_LIMITS.minAge} years old`;
  }

  return true;
}

export function validatePassportSeries(value: string): ValidationResult {
  const series = value.trim();

  if (!series) {
    return 'Enter your passport series';
  }

  if (!DIGITS_4_RE.test(series)) {
    return 'Passport series must contain exactly 4 digits';
  }

  return true;
}

export function validatePassportNumber(value: string): ValidationResult {
  const number = value.trim();

  if (!number) {
    return 'Enter your passport number';
  }

  if (!DIGITS_6_RE.test(number)) {
    return 'Passport number must contain exactly 6 digits';
  }

  return true;
}

/**
 * Whole-form validation helper (mirrors the backend DTO constraints).
 * Kept for imperative checks/tests; the form itself validates fields through
 * React Hook Form using the per-field validators above.
 */
export function validateLoanForm(values: LoanFormValues, now: Date = new Date()): LoanFormErrors {
  const errors: LoanFormErrors = {};

  const checks: Array<[keyof LoanFormValues, ValidationResult]> = [
    ['amount', validateAmount(values.amount)],
    ['term', validateTerm(values.term)],
    ['lastName', validateLastName(values.lastName)],
    ['firstName', validateFirstName(values.firstName)],
    ['middleName', validateMiddleName(values.middleName)],
    ['email', validateEmail(values.email)],
    ['birthdate', validateBirthdate(values.birthdate, now)],
    ['passportSeries', validatePassportSeries(values.passportSeries)],
    ['passportNumber', validatePassportNumber(values.passportNumber)],
  ];

  for (const [field, result] of checks) {
    if (result !== true) {
      errors[field] = result;
    }
  }

  return errors;
}
