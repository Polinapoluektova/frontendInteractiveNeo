import { useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { INITIAL_FORM_VALUES, TERM_OPTIONS } from '../../constants/loan';
import type { LoanFormValues } from '../../types/loan';
import { formatMoney, formatTermOption, getMaxBirthdate } from '../../utils/format';
import {
  validateAmount,
  validateBirthdate,
  validateEmail,
  validateFirstName,
  validateLastName,
  validateMiddleName,
  validatePassportNumber,
  validatePassportSeries,
  validateTerm,
} from '../../utils/validation';
import { Alert } from '../Alert/Alert';
import { AmountSlider } from '../AmountSlider/AmountSlider';
import { Divider } from '../Divider/Divider';
import { FormField } from '../FormField/FormField';
import { Input } from '../Input/Input';
import { Loader } from '../Loader/Loader';
import { Select } from '../Select/Select';
import './LoanForm.scss';

interface LoanFormProps {
  isSubmitting: boolean;
  serverError?: string | null;
  onSubmit: (values: LoanFormValues) => void;
  onDismissError?: () => void;
}

const TERM_SELECT_OPTIONS = TERM_OPTIONS.map((term) => ({
  value: term,
  label: formatTermOption(term),
}));

export function LoanForm({ isSubmitting, serverError, onSubmit, onDismissError }: LoanFormProps) {
  const maxBirthdate = useMemo(() => getMaxBirthdate(), []);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, touchedFields },
  } = useForm<LoanFormValues>({
    defaultValues: { ...INITIAL_FORM_VALUES },
    mode: 'onTouched',
    reValidateMode: 'onChange',
    shouldFocusError: true,
  });

  const amount = watch('amount');
  const birthdate = watch('birthdate');
  const middleName = watch('middleName');
  const summaryValue = Number.isFinite(amount) && amount > 0 ? formatMoney(amount) : '—';

  const submitForm: SubmitHandler<LoanFormValues> = (values) => {
    if (isSubmitting) {
      return;
    }

    onSubmit({
      amount: values.amount,
      term: values.term,
      lastName: values.lastName.trim(),
      firstName: values.firstName.trim(),
      middleName: values.middleName.trim(),
      birthdate: values.birthdate,
      passportSeries: values.passportSeries.trim(),
      passportNumber: values.passportNumber.trim(),
      email: values.email.trim(),
    });
  };

  const isValidField = (field: keyof LoanFormValues) =>
    Boolean(touchedFields[field]) && !errors[field];

  return (
    <form
      className="loan-form"
      name="prescoring"
      noValidate
      aria-labelledby="loan-form-title"
      onSubmit={handleSubmit(submitForm)}
    >
      <div className="loan-form__top">
        <div className="loan-form__col">
          <div className="loan-form__head">
            <h3 className="loan-form__title" id="loan-form-title">
              Customize your card
            </h3>
            <span className="loan-form__step">Step 1 of 5</span>
          </div>

          <Controller
            control={control}
            name="amount"
            rules={{ validate: validateAmount }}
            render={({ field, fieldState }) => (
              <AmountSlider
                value={field.value}
                error={fieldState.error?.message}
                valid={Boolean(touchedFields.amount) && !fieldState.error}
                onChange={field.onChange}
                onBlur={field.onBlur}
              />
            )}
          />
        </div>

        <Divider orientation="vertical" variant="dashed" className="loan-form__divider" />

        <div className="loan-form__col loan-form__col--summary">
          <h4 className="loan-form__summary-title">You have chosen the amount</h4>
          <p className="loan-form__summary-value">{summaryValue}</p>
          <Divider className="loan-form__summary-line" />
        </div>
      </div>

      <div className="loan-form__contact" role="group" aria-labelledby="contact-information-title">
        <h4 className="loan-form__subtitle" id="contact-information-title">
          Contact Information
        </h4>

        <div className="loan-form__grid">
          <FormField
            label="Your last name"
            required
            error={errors.lastName?.message}
            valid={isValidField('lastName')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Input
                id={id}
                type="text"
                placeholder="For Example Doe"
                autoComplete="family-name"
                aria-required="true"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('lastName', { validate: validateLastName })}
              />
            )}
          </FormField>

          <FormField
            label="Your first name"
            required
            error={errors.firstName?.message}
            valid={isValidField('firstName')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Input
                id={id}
                type="text"
                placeholder="For Example Jhon"
                autoComplete="given-name"
                aria-required="true"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('firstName', { validate: validateFirstName })}
              />
            )}
          </FormField>

          <FormField
            label="Your patronymic"
            error={errors.middleName?.message}
            valid={isValidField('middleName') && Boolean(middleName.trim())}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Input
                id={id}
                type="text"
                placeholder="For Example Victorovich"
                autoComplete="additional-name"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('middleName', { validate: validateMiddleName })}
              />
            )}
          </FormField>

          <FormField
            label="Select term"
            required
            error={errors.term?.message}
            valid={isValidField('term')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Select
                id={id}
                options={TERM_SELECT_OPTIONS}
                aria-required="true"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('term', {
                  setValueAs: (value: string) => Number(value),
                  validate: validateTerm,
                })}
              />
            )}
          </FormField>

          <FormField
            label="Your email"
            required
            error={errors.email?.message}
            valid={isValidField('email')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Input
                id={id}
                type="email"
                inputMode="email"
                placeholder="test@gmail.com"
                autoComplete="email"
                aria-required="true"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('email', { validate: validateEmail })}
              />
            )}
          </FormField>

          <FormField
            label="Your date of birth"
            required
            error={errors.birthdate?.message}
            valid={isValidField('birthdate')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <div className="field__date">
                <Input
                  id={id}
                  className={birthdate ? 'field__input--filled' : ''}
                  type="date"
                  min="1900-01-01"
                  max={maxBirthdate}
                  autoComplete="bday"
                  aria-required="true"
                  aria-describedby={describedBy}
                  invalid={invalid}
                  valid={valid}
                  {...register('birthdate', { validate: (value) => validateBirthdate(value) })}
                />
                {!birthdate && (
                  <span className="field__placeholder" aria-hidden="true">
                    Select Date and Time
                  </span>
                )}
              </div>
            )}
          </FormField>

          <FormField
            label="Your passport series"
            required
            error={errors.passportSeries?.message}
            valid={isValidField('passportSeries')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Input
                id={id}
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="0000"
                autoComplete="off"
                aria-required="true"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('passportSeries', { validate: validatePassportSeries })}
              />
            )}
          </FormField>

          <FormField
            label="Your passport number"
            required
            error={errors.passportNumber?.message}
            valid={isValidField('passportNumber')}
          >
            {({ id, describedBy, invalid, valid }) => (
              <Input
                id={id}
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                autoComplete="off"
                aria-required="true"
                aria-describedby={describedBy}
                invalid={invalid}
                valid={valid}
                {...register('passportNumber', { validate: validatePassportNumber })}
              />
            )}
          </FormField>
        </div>
      </div>

      {serverError && (
        <Alert className="loan-form__alert" message={serverError} onDismiss={onDismissError} />
      )}

      <div className="loan-form__actions">
        <button
          type="submit"
          className="button button--primary loan-form__submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting || undefined}
        >
          {isSubmitting && <Loader size="sm" />}
          <span>{isSubmitting ? 'Sending…' : 'Continue'}</span>
        </button>
      </div>
    </form>
  );
}
