import { cloneElement, useId, useState } from 'react';
import type { FocusEvent, KeyboardEvent, MouseEvent, ReactElement, ReactNode } from 'react';
import './Tooltip.scss';

type TooltipPlacement = 'top' | 'right' | 'bottom' | 'left';

interface TriggerProps {
  'aria-describedby'?: string;
  onMouseEnter?: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
}

interface TooltipProps {
  content: ReactNode;
  children: ReactElement<TriggerProps>;
  placement?: TooltipPlacement;
  className?: string;
}

export function Tooltip({ content, children, placement = 'top', className }: TooltipProps) {
  const tooltipId = useId();
  const [isOpen, setIsOpen] = useState(false);

  const show = () => setIsOpen(true);
  const hide = () => setIsOpen(false);

  const trigger = cloneElement(children, {
    'aria-describedby': isOpen
      ? [children.props['aria-describedby'], tooltipId].filter(Boolean).join(' ')
      : children.props['aria-describedby'],
    onMouseEnter: (event) => {
      children.props.onMouseEnter?.(event);
      show();
    },
    onMouseLeave: (event) => {
      children.props.onMouseLeave?.(event);
      hide();
    },
    onFocus: (event) => {
      children.props.onFocus?.(event);
      show();
    },
    onBlur: (event) => {
      children.props.onBlur?.(event);
      hide();
    },
    onKeyDown: (event) => {
      children.props.onKeyDown?.(event);
      if (event.key === 'Escape') {
        hide();
      }
    },
  });

  return (
    <span className={`tooltip${className ? ` ${className}` : ''}`}>
      {trigger}
      <span
        className={`tooltip__content tooltip__content--${placement}`}
        id={tooltipId}
        role="tooltip"
        hidden={!isOpen}
      >
        {content}
      </span>
    </span>
  );
}
