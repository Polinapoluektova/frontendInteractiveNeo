import { useCallback, useState } from 'react';
import { createStatement, getErrorMessage, selectLoanOffer } from '../api/dealApi';
import type {
  ApplicationStep,
  LoanOffer,
  LoanStatementRequest,
  StatusMessage,
} from '../types/loan';

export const DECISION_MESSAGE: StatusMessage = {
  title: 'The preliminary decision has been sent to your email.',
  text: 'In the letter you can get acquainted with the preliminary decision on the credit card.',
};

export function getOfferKey(offer: LoanOffer): string {
  return `${offer.rate}-${offer.isInsuranceEnabled ? 'insurance' : 'no-insurance'}-${
    offer.isSalaryClient ? 'salary' : 'no-salary'
  }`;
}

export function useLoanApplication() {
  const [step, setStep] = useState<ApplicationStep>('form');
  const [offers, setOffers] = useState<LoanOffer[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingOfferKey, setPendingOfferKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<StatusMessage | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const submitStatement = useCallback(async (payload: LoanStatementRequest): Promise<boolean> => {
    setError(null);
    setIsSubmitting(true);

    try {
      const receivedOffers = await createStatement(payload);

      if (receivedOffers.length === 0) {
        setError('The bank did not return any loan offers. Please try again.');
        return false;
      }

      setOffers(receivedOffers);
      setStep('offers');
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const selectOffer = useCallback(async (offer: LoanOffer): Promise<void> => {
    setError(null);
    setPendingOfferKey(getOfferKey(offer));

    try {
      await selectLoanOffer(offer);
      setMessage(DECISION_MESSAGE);
      setStep('message');
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setPendingOfferKey(null);
    }
  }, []);

  return {
    step,
    offers,
    isSubmitting,
    pendingOfferKey,
    error,
    message,
    clearError,
    submitStatement,
    selectOffer,
  };
}
