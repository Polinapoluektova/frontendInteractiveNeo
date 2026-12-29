import { useEffect, useRef } from 'react';
import { useLoanApplication } from '../../hooks/useLoanApplication';
import type { ApplicationStep, LoanFormValues, LoanStatementRequest } from '../../types/loan';
import { LoanForm } from '../LoanForm/LoanForm';
import { OfferList } from '../OfferList/OfferList';
import { StatusMessageBox } from '../StatusMessageBox/StatusMessageBox';
import './ApplicationSection.scss';

interface ApplicationSectionProps {
  onStepChange?: (step: ApplicationStep) => void;
}

export const ApplicationSection = ({ onStepChange }: ApplicationSectionProps) => {
  const {
    step,
    offers,
    isSubmitting,
    pendingOfferKey,
    error,
    message,
    clearError,
    submitStatement,
    selectOffer,
  } = useLoanApplication();

  const sectionRef = useRef<HTMLElement>(null);
  const previousStepRef = useRef(step);

  useEffect(() => {
    onStepChange?.(step);
  }, [step, onStepChange]);

  useEffect(() => {
    if (previousStepRef.current === step) {
      return;
    }
    previousStepRef.current = step;
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [step]);

  const handleFormSubmit = (values: LoanFormValues) => {
    const payload: LoanStatementRequest = {
      amount: values.amount,
      term: values.term,
      firstName: values.firstName,
      lastName: values.lastName,
      middleName: values.middleName || undefined,
      birthdate: values.birthdate,
      passportSeries: values.passportSeries,
      passportNumber: values.passportNumber,
      email: values.email,
    };

    void submitStatement(payload);
  };

  const handleSelectOffer = (offer: (typeof offers)[number]) => {
    void selectOffer(offer);
  };

  return (
    <section
      className="application"
      id="application"
      ref={sectionRef}
      aria-label="Credit card application"
    >
      {step === 'form' && (
        <LoanForm
          isSubmitting={isSubmitting}
          serverError={error}
          onSubmit={handleFormSubmit}
          onDismissError={clearError}
        />
      )}

      {step === 'offers' && (
        <OfferList
          offers={offers}
          pendingOfferKey={pendingOfferKey}
          error={error}
          onDismissError={clearError}
          onSelect={handleSelectOffer}
        />
      )}

      {step === 'message' && message && <StatusMessageBox message={message} />}
    </section>
  );
};
