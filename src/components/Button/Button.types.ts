import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Content inside the button */
  children?: React.ReactNode;
  /** Additional CSS class names — use this to apply your own styles (headless) */
  className?: string;
  /** Disables the button */
  disabled?: boolean;
  /** Click handler */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /**
   * Visual variant hint — no styles are applied by the library.
   * Consumers can use this to conditionally apply class names.
   */
  variant?: 'primary' | 'secondary' | 'ghost';
  /**
   * Size hint — no styles are applied by the library.
   * Consumers can use this to conditionally apply class names.
   */
  size?: 'sm' | 'md' | 'lg';
}
