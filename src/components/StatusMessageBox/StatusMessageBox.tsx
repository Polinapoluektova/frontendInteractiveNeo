import type { StatusMessage } from '../../types/loan';
import './StatusMessageBox.scss';

interface StatusMessageBoxProps {
  message: StatusMessage;
}

export function StatusMessageBox({ message }: StatusMessageBoxProps) {
  return (
    <div className="status-message" role="status" aria-live="polite">
      <p className="status-message__title">{message.title}</p>
      <p className="status-message__text">{message.text}</p>
    </div>
  );
}
