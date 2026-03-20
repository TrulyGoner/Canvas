import type { ButtonHTMLAttributes } from 'react';
import './button.scss';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function IconButton({ active, children, className = '', ...rest }: IconButtonProps) {
  return (
    <button
      className={`icon-button${active ? ' icon-button--active' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
