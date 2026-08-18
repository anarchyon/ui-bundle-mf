import clsx from 'clsx';
import type { ComponentSize } from '../types/common.interface';

export const sizeClasses = (size: ComponentSize) =>
  clsx({
    'uib-sm': size === 'sm',
    'uib-md': size === 'md',
    'uib-lg': size === 'lg',
    'uib-xl': size === 'xl',
  });
