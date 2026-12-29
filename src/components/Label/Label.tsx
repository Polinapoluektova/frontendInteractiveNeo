import type { LabelHTMLAttributes, ReactNode } from 'react';
import './Label.scss';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  children: ReactNode;
}

export function Label({ required, className, children, ...props }: LabelProps) {
  return (
    <label className={`label${className ? ` ${className}` : ''}`} {...props}>
      {children}
      {required && (
        <span className="label__required" aria-hidden="true">
          {' '}
          *
        </span>
      )}
    </label>
  );
}
