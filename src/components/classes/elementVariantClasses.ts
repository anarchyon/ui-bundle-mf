import clsx from 'clsx';
import type { ComponentVariant } from '../types/common.interface';

export const variantClasses = (variant: ComponentVariant) =>
  clsx({
    'uib-solid': variant === 'solid',
    'uib-outline': variant === 'outline',
    'uib-flat': variant === 'flat',
    'uib-ghost': variant === 'ghost',
  });
