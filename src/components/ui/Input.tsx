import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ hasError = false, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`w-full rounded-xl bg-surface-base px-3.5 py-2.5 text-sm text-foreground placeholder:text-slate-400 dark:placeholder:text-slate-500 border transition-all duration-150 focus:outline-none focus:ring-2 ${
          hasError
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-hairline hover:border-hairline-strong focus:border-[var(--wing-accent)] focus:ring-indigo-500/15'
        } ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
