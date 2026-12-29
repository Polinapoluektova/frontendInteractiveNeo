import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { CheckCircleIcon } from '../icons';
import './Input.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  valid?: boolean;
  suffix?: string;
  wrapperClassName?: string;
}

/**
 * компонент InputHTMLAttributes<HTMLInputElement> умеет все, что и
 * обычный <input> +
 *  * invalid — состояние «поле с ошибкой» (красная рамка),
 *  * valid — верно заполненное поле,
 *  * suffix — в конце «₽»,
 *  */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid = false, valid = false, suffix, className, wrapperClassName, ...props },
  ref,
) {
  const wrapperClasses = [
    'input',
    invalid && 'input--invalid',
    valid && 'input--valid',
    suffix && 'input--has-suffix',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={wrapperClasses}>
      <input
        ref={ref}
        className={`input__control${className ? ` ${className}` : ''}`}
        aria-invalid={invalid || undefined}
        {...props}
      />
      {valid && (
        <span className="input__success" aria-hidden="true">
          <CheckCircleIcon width={18} height={18} />
        </span>
      )}
      {suffix && (
        <span className="input__suffix" aria-hidden="true">
          {suffix}
        </span>
      )}
    </span>
  );
});
