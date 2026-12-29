import { useEffect, useId, useState } from 'react';
import type { CSSProperties, ChangeEvent } from 'react';
import { LOAN_LIMITS } from '../../constants/loan';
import { formatMoney } from '../../utils/format';
import { InfoIcon } from '../icons';
import { Input } from '../Input/Input';
import { Label } from '../Label/Label';
import { Tooltip } from '../Tooltip/Tooltip';
import './AmountSlider.scss';

interface AmountSliderProps {
  value: number;
  error?: string;
  valid?: boolean;
  onChange: (value: number) => void;
  onBlur?: () => void;
}

const AMOUNT_HINT = `Enter an amount from ${formatMoney(LOAN_LIMITS.sliderMin)} to ${formatMoney(
  LOAN_LIMITS.sliderMax,
)} using the input or the slider.`;

/**
 * числовой инпут и слайдер range всегда показывают одно и то же значение
 * Числовой инпут может принмать значение вне диапазона
 * => показать понятное сообщение об ошибке, а не просто обрезать ввод
 */
export function AmountSlider({ value, error, valid, onChange, onBlur }: AmountSliderProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [draft, setDraft] = useState(() => (Number.isFinite(value) ? String(value) : ''));

  useEffect(() => {
    setDraft((previous) => {
      if (previous === '') {
        return Number.isFinite(value) ? String(value) : '';
      }
      return Number(previous) === value || !Number.isFinite(value) ? previous : String(value);
    });
  }, [value]);

  const clamped = Number.isFinite(value)
    ? Math.min(Math.max(value, LOAN_LIMITS.sliderMin), LOAN_LIMITS.sliderMax)
    : LOAN_LIMITS.sliderMin;
  const fillPercent =
    ((clamped - LOAN_LIMITS.sliderMin) / (LOAN_LIMITS.sliderMax - LOAN_LIMITS.sliderMin)) * 100;

  const handleNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;
    setDraft(rawValue);

    if (rawValue === '') {
      onChange(Number.NaN);
      return;
    }

    const nextValue = Number(rawValue);
    onChange(Number.isFinite(nextValue) ? nextValue : Number.NaN);
  };

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = Number(event.target.value);
    setDraft(String(nextValue));
    onChange(nextValue);
  };

  return (
    <div
      className={`amount-slider${error ? ' amount-slider--invalid' : ''}${
        valid ? ' amount-slider--valid' : ''
      }`}
    >
      <div className="amount-slider__head">
        <div className="amount-slider__label-group">
          <Label className="amount-slider__label" htmlFor={inputId} required>
            Loan amount
          </Label>
          <Tooltip content={AMOUNT_HINT}>
            <button
              type="button"
              className="amount-slider__hint"
              aria-label="About the loan amount"
            >
              <InfoIcon width={18} height={18} />
            </button>
          </Tooltip>
        </div>

        <Input
          id={inputId}
          wrapperClassName="amount-slider__number"
          className="amount-slider__number-control"
          type="number"
          inputMode="numeric"
          min={LOAN_LIMITS.sliderMin}
          max={LOAN_LIMITS.sliderMax}
          step={LOAN_LIMITS.sliderStep}
          value={draft}
          suffix="₽"
          invalid={Boolean(error)}
          valid={Boolean(valid)}
          aria-required="true"
          aria-describedby={error ? errorId : undefined}
          onChange={handleNumberChange}
          onBlur={onBlur}
        />
      </div>

      <input
        className="amount-slider__input"
        type="range"
        min={LOAN_LIMITS.sliderMin}
        max={LOAN_LIMITS.sliderMax}
        step={LOAN_LIMITS.sliderStep}
        value={clamped}
        style={{ '--amount-fill': `${fillPercent}%` } as CSSProperties}
        aria-label="Loan amount slider"
        aria-valuetext={formatMoney(clamped)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={handleSliderChange}
        onBlur={onBlur}
      />

      <div className="amount-slider__limits" aria-hidden="true">
        <span>{formatMoney(LOAN_LIMITS.sliderMin)}</span>
        <span>{formatMoney(LOAN_LIMITS.sliderMax)}</span>
      </div>

      {error && (
        <p className="amount-slider__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
