import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
} from 'react';
import { Input as HeadlessInput } from '@headlessui/react';
import type { InputProps as HeadlessInputProps } from '@headlessui/react';
import type {
  ComponentColor,
  ComponentSize,
  ComponentVariant,
} from '../types/common.interface';
import clsx from 'clsx';
import '../styles/variants.css';
import ClearButton from '../shared/ClearButton/ClearButton';
import { sizeClasses, colorClasses, variantClasses } from '../classes';

interface InputProps extends Omit<HeadlessInputProps, 'onChange'> {
  className?: string;
  inputSize?: ComponentSize;
  variant?: ComponentVariant;
  color?: ComponentColor;
  leadingElement?: React.ReactNode;
  trailingElement?: React.ReactNode;
  clearable?: boolean;
  clearElement?: React.ReactNode;
  isError?: boolean;
  errorMessage?: string;
  onChange?: (value: string) => void;
}

interface InputRef {
  focus: () => void;
}

const Input = forwardRef<InputRef, InputProps>(
  (
    {
      className,
      inputSize = 'md',
      variant = 'outline',
      color = 'primary',
      leadingElement,
      trailingElement,
      clearable = false,
      clearElement,
      isError,
      errorMessage,
      onChange,
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [value, setValue] = React.useState('');

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
    }));

    const baseClasses = clsx(
      'inline-flex items-center justify-center',
      'focus:outline-none transition-colors group',
    );
    const inputClasses = clsx(
      variant !== 'flat' && baseClasses,
      'uib-field uib-rounded',
      sizeClasses(inputSize),
      colorClasses(color),
      variantClasses(variant),
      variant !== 'flat' && 'uib-padding',
      variant === 'flat' && 'pb-1',
      { 'uib-error': isError },
      className,
    );
    const inputSelfClasses = clsx('h-full focus:outline-none', {
      'uib-flat-border': variant === 'flat',
    });
    const flatContainerInputClasses = clsx(
      'uib-flat-border uib-padding w-full h-full',
      baseClasses,
    );

    const clear = useCallback(() => {
      if (onChange) onChange('');
      else {
        setValue('');
        if (inputRef.current) {
          inputRef.current.value = '';
        }
      }
    }, [onChange]);

    const focus = () => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };

    useEffect(() => {
      const escapePress = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && e.target === inputRef.current) {
          clear();
        }
      };
      document.addEventListener('keydown', escapePress);

      return () => document.removeEventListener('keydown', escapePress);
    }, [clear]);

    const clearButton = useMemo(() => {
      if (!clearable) return undefined;
      return props.value || value
        ? (clearElement ?? <ClearButton size={inputSize} clear={clear} />)
        : undefined;
    }, [clearElement, clearable, inputSize, props.value, value, clear]);

    const input = (
      <HeadlessInput
        {...props}
        ref={inputRef}
        className={inputSelfClasses}
        placeholder={props.placeholder ?? 'Введите...'}
        onChange={(e) => {
          if (onChange) onChange(e.target.value);
          else setValue(e.target.value);
        }}
      />
    );

    if (variant === 'flat')
      return (
        <div
          ref={containerRef}
          className={inputClasses}
          title={errorMessage}
          onClick={focus}
        >
          <div className={flatContainerInputClasses}>
            {leadingElement}
            {input}
            {clearButton}
            {trailingElement}
          </div>
        </div>
      );

    return (
      <div
        ref={containerRef}
        className={inputClasses}
        title={errorMessage}
        onClick={focus}
      >
        {leadingElement}
        {input}
        {clearButton}
        {trailingElement}
      </div>
    );
  },
);

export default Input;
