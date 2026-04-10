import React from 'react';
import { useButton } from '@mui/base/useButton';
import type { ButtonProps } from './Button.types';

/**
 * Headless Button component built on top of MUI Base's `useButton` hook.
 *
 * No styles are applied — bring your own via `className`.
 * Use the `variant` and `size` props as hints to conditionally apply class names.
 *
 * @example
 * <Button
 *   variant="primary"
 *   size="md"
 *   className="bg-blue-600 text-white px-4 py-2 rounded"
 *   onClick={() => console.log('clicked')}
 * >
 *   Click me
 * </Button>
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      disabled = false,
      variant,
      size,
      onClick,
      ...rest
    },
    ref
  ) => {
    const { getRootProps } = useButton({
      disabled,
      rootRef: ref,
    });

    const rootProps = getRootProps();

    return (
      <button
        {...rest}
        {...rootProps}
        ref={rootProps.ref}
        className={className}
        onClick={onClick ?? rootProps.onClick}
        data-variant={variant}
        data-size={size}
        data-disabled={disabled || undefined}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export default Button;
