import { CloseIcon } from '../icons';
import './Alert.scss';

interface AlertProps {
  message: string;
  className?: string;
  onDismiss?: () => void;
}

export function Alert({ message, className, onDismiss }: AlertProps) {
  return (
    <div className={`alert${className ? ` ${className}` : ''}`} role="alert">
      <span className="alert__icon" aria-hidden="true">
        !
      </span>
      <p className="alert__text">{message}</p>
      {onDismiss && (
        <button
          type="button"
          className="alert__close"
          aria-label="Dismiss error"
          onClick={onDismiss}
        >
          <CloseIcon width={18} height={18} />
        </button>
      )}
    </div>
  );
}
