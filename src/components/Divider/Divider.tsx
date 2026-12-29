import './Divider.scss';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed';
  className?: string;
  decorative?: boolean;
}

export function Divider({
  orientation = 'horizontal',
  variant = 'solid',
  className,
  decorative = true,
}: DividerProps) {
  const classes = ['divider', `divider--${orientation}`, `divider--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      role={decorative ? undefined : 'separator'}
      aria-orientation={decorative ? undefined : orientation}
      aria-hidden={decorative ? true : undefined}
    />
  );
}
