import clsx from 'clsx';

export const optionSizeClasses = (size: string) =>
  clsx({
    'uib-option-sm': size === 'sm',
    'uib-option-md': size === 'md',
    'uib-option-lg': size === 'lg',
    'uib-option-xl': size === 'xl',
  });
