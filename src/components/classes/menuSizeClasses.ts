import clsx from 'clsx';

export const menuSizeClasses = (size: string) =>
  clsx({
    'uib-menu-sm': size === 'sm',
    'uib-menu-md': size === 'md',
    'uib-menu-lg': size === 'lg',
    'uib-menu-xl': size === 'xl',
  });
