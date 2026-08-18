import clsx from 'clsx';
import type { ComponentColor } from '../types/common.interface';

export const colorClasses = (color: ComponentColor) =>
  clsx({
    'uib-primary': color === 'primary',
    'uib-secondary': color === 'secondary',
    'uib-danger': color === 'danger',
    'uib-gray': color === 'gray',
  });
