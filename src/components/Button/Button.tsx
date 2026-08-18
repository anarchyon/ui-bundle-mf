import React from 'react';
import { Button as HeadlessButton } from '@headlessui/react';
import type { ButtonProps as HeadlessButtonProps } from '@headlessui/react';
import clsx from 'clsx';
import type {
  ComponentColor,
  ComponentSize,
  ComponentVariant,
} from '../types/common.interface';
import '../styles/variants.css';
import { colorClasses, sizeClasses, variantClasses } from '../classes';

interface ButtonProps extends HeadlessButtonProps {
  className?: string;
  children: React.ReactNode;
  size?: ComponentSize;
  variant?: ComponentVariant;
  color?: ComponentColor;
}

const Button = ({
  children,
  size = 'md',
  className,
  color = 'primary',
  variant = 'solid',
  ...props
}: ButtonProps) => {
  const baseClasses = clsx(
    'inline-flex items-center justify-center shrink-0',
    'focus:outline-none cursor-pointer select-none',
    'font-medium transition-all duration-300',
    'data-disabled:cursor-default data-disabled:bg-gray-200',
    'data-disabled:text-foreground-gray data-disabled:border-gray-300',
  );
  const buttonClasses = clsx(
    baseClasses,
    'uib-button uib-rounded',
    sizeClasses(size),
    variantClasses(variant),
    colorClasses(color),
    variant !== 'flat' && 'uib-padding',
    className,
  );

  return (
    <HeadlessButton className={buttonClasses} {...props}>
      {variant === 'flat' ? (
        <div className="uib-flat-border uib-padding">{children}</div>
      ) : (
        children
      )}
    </HeadlessButton>
  );
};

export default Button;
