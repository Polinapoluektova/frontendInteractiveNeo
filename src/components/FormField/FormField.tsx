import { useId } from 'react';
import type { ReactNode } from 'react';
import { Label } from '../Label/Label';
import './FormField.scss';

export interface FormFieldRenderProps {
  id: string;
  describedBy?: string;
  invalid: boolean;
  valid: boolean;
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  valid?: boolean;
  className?: string;
  children: (props: FormFieldRenderProps) => ReactNode;
}

export function FormField({
  label,
  required,
  error,
  valid = false,
  className,
  children,
}: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const isInvalid = Boolean(error);
  const isFieldClass = [
    'field',
    isInvalid && 'field--invalid',
    !isInvalid && valid && 'field--valid',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={isFieldClass}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children({
        id,
        describedBy: isInvalid ? errorId : undefined,
        invalid: isInvalid,
        valid: !isInvalid && valid,
      })}
      {error && (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
