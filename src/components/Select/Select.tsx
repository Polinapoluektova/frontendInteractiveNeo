import { forwardRef } from 'react';
import type { ReactNode, SelectHTMLAttributes } from 'react';
import { CheckCircleIcon, ChevronDownIcon } from '../icons';
import './Select.scss';

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[];
  invalid?: boolean;
  valid?: boolean;
  placeholder?: string;
  children?: ReactNode;
  wrapperClassName?: string;
}

/**
 * * нативный <select> (стандартное поведение выпадающего списка в браузере)
 *  * с кастомной стрелкой и теми же состояниями (активное / ошибка / успех),
 *  * что и у базового компонента Input.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    options,
    invalid = false,
    valid = false,
    placeholder,
    className,
    wrapperClassName,
    children,
    ...props
  },
  ref,
) {
  const wrapperClasses = [
    'select',
    invalid && 'select--invalid',
    valid && 'select--valid',
    wrapperClassName,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={wrapperClasses}>
      <select
        ref={ref}
        className={`select__control${className ? ` ${className}` : ''}`}
        aria-invalid={invalid || undefined}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
        {children}
      </select>
      <ChevronDownIcon className="select__arrow" />
      {valid && (
        <span className="select__success" aria-hidden="true">
          <CheckCircleIcon width={18} height={18} />
        </span>
      )}
    </span>
  );
});
