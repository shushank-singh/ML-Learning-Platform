import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'subtle' | 'gradient';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const VARIANT_CLASSES: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-surface-base border border-hairline shadow-apple-sm',
  elevated: 'bg-surface-elevated border border-hairline shadow-apple-md',
  subtle: 'bg-surface-subtle border border-hairline',
  gradient: 'surface-gradient-soft',
};

const PADDING_CLASSES: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', padding = 'md', className = '', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`rounded-2xl transition-colors duration-150 ${VARIANT_CLASSES[variant]} ${PADDING_CLASSES[padding]} ${className}`}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';
