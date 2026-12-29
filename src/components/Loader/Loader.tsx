import './Loader.scss';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

export function Loader({ size = 'sm', label = 'Loading', className }: LoaderProps) {
  return (
    <span
      className={`loader loader--${size}${className ? ` ${className}` : ''}`}
      role="status"
      aria-label={label}
    />
  );
}
