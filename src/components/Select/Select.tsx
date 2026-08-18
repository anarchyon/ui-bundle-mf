import React, {
  forwardRef,
  useCallback,
  useMemo,
  useState,
  type Ref,
} from 'react';
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  type ListboxProps,
} from '@headlessui/react';
import type {
  ComponentColor,
  ComponentSize,
  ComponentVariant,
  SvgComponent,
} from '../types/common.interface';
import clsx from 'clsx';
import '../styles/variants.css';
import {
  colorClasses,
  menuAnimation,
  menuSizeClasses,
  optionSizeClasses,
  sizeClasses,
  variantClasses,
} from '../classes';
import { getString } from '../utils/getString';
import IconButton from '../shared/IconButton/IconButton';
import { IconCheck } from '@tabler/icons-react';
import { IconX } from '@tabler/icons-react';
import { IconChevronDown } from '@tabler/icons-react';

type TTAG = React.ExoticComponent<{
  children?: React.ReactNode;
}>;
interface DefaultT {
  value: string;
  id: string;
}

interface BaseSelectProps<T> {
  variant?: ComponentVariant;
  options?: T[];
  keyForOptionValue?: keyof T;
  keyForOptionId?: keyof T;
  optionContent?: (option: T) => React.ReactNode;
  withCheckIcon?: 'start' | 'end';
  checkIcon?: SvgComponent;
  leadingElement?: React.ReactNode;
  trailingElement?: React.ReactNode;
  chevronElement?: React.ReactNode;
  size?: ComponentSize;
  color?: ComponentColor;
  isError?: boolean;
  errorMessage?: string;
  selectButtonClassname?: string;
  optionClassName?: string;
  clearable?: boolean;
  clearIcon?: SvgComponent;
}

interface SingleSelectProps<T>
  extends
    BaseSelectProps<T>,
    Omit<
      ListboxProps<TTAG, T, T>,
      'value' | 'onChange' | 'multiple' | 'children'
    > {
  value?: T | null;
  onChange?: (value: T | null) => void;
  multiple?: false;
  singleButtonContent?: (value: T) => React.JSX.Element;
  multipleButtonContent?: never;
}

interface MultipleSelectProps<T>
  extends
    BaseSelectProps<T>,
    Omit<
      ListboxProps<TTAG, T[], T[]>,
      'value' | 'onChange' | 'multiple' | 'children'
    > {
  value?: T[];
  onChange?: (value: T[]) => void;
  multiple: true;
  multipleButtonContent?: (value: T[]) => React.JSX.Element;
  singleButtonContent?: never;
}

type SelectProps<T> = SingleSelectProps<T> | MultipleSelectProps<T>;

const Select = forwardRef(function Select<T = DefaultT>(
  {
    variant = 'outline',
    options = [],
    keyForOptionValue,
    keyForOptionId,
    optionClassName,
    optionContent,
    leadingElement,
    trailingElement,
    chevronElement,
    size = 'md',
    color = 'primary',
    isError,
    errorMessage,
    singleButtonContent,
    multipleButtonContent,
    selectButtonClassname,
    multiple = false,
    withCheckIcon,
    checkIcon,
    clearable,
    clearIcon,
    ...props
  }: SelectProps<T>,
  ref: Ref<HTMLButtonElement>,
) {
  const valueKey = keyForOptionValue ?? ('value' as keyof T);
  const idKey = keyForOptionId ?? ('id' as keyof T);
  const [internalValue, setInternalValue] = useState<T | T[] | null>(null);

  const baseClasses = clsx(
    'w-full inline-flex items-center justify-center focus:outline-none',
    'transition-all duration-300',
  );
  const flatContainerSelectClasses = clsx(
    'uib-flat-border uib-padding w-full h-full',
    baseClasses,
  );
  const selectButtonClasses = clsx(
    baseClasses,
    'uib-field uib-rounded uib-padding',
    sizeClasses(size),
    colorClasses(color),
    variantClasses(variant),
    { 'uib-error': isError },
    selectButtonClassname,
  );
  const optionsClasses = clsx(
    menuSizeClasses(size),
    colorClasses(color),
    variantClasses(variant),
    menuAnimation,
    'uib-menu uib-rounded',
    'w-[calc(var(--button-width)-2px)] [--anchor-gap:0.25rem]',
    'bg-(--color-surface) focus:outline-none',
  );
  const optionClasses = clsx(
    optionSizeClasses(size),
    colorClasses(color),
    'uib-option flex items-center gap-1 cursor-default select-none',
    withCheckIcon !== 'start' && 'uib-padding',
    withCheckIcon && 'uib-transparent',
    optionClassName,
  );

  const chevronButton = useMemo(() => {
    if (props.disabled) return undefined;
    return chevronElement ?? <IconButton size={size} Icon={IconChevronDown} />;
  }, [chevronElement, props.disabled, size]);

  const clear = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.stopPropagation();
      if (multiple) {
        if (props.onChange) (props.onChange as (value: T[]) => void)([]);
        else setInternalValue([]);
      } else {
        if (props.onChange) (props.onChange as (value: T | null) => void)(null);
        else setInternalValue(null);
      }
    },
    [multiple, props.onChange],
  );

  const clearButton = useMemo(
    () => (
      <IconButton
        size={size}
        Icon={clearIcon ?? IconX}
        onClick={clear}
        onPointerDown={(e) => e.stopPropagation()}
        className="cursor-pointer"
      />
    ),
    [clear, clearIcon, size],
  );

  const listboxButtonContent = (value: T | T[] | undefined) => {
    let valueContent: React.ReactNode;
    let showClearButton = false;
    if (Array.isArray(value)) {
      if (value.length !== 0) showClearButton = true;
      if (multipleButtonContent)
        valueContent = value.length === 0 ? '' : multipleButtonContent(value);
      else
        valueContent = (value as T[])
          .map((option) => getString(option[valueKey]))
          .join(', ');
    } else {
      if (value) showClearButton = true;
      if (singleButtonContent)
        valueContent = !value ? '' : singleButtonContent(value);
      else valueContent = getString((value as T)?.[valueKey]);
    }
    const content = (
      <>
        {leadingElement}
        {<div className="flex-1 flex items-center">{valueContent}</div>}
        {!props.disabled && clearable && showClearButton && clearButton}
        {chevronButton}
        {trailingElement}
      </>
    );
    if (variant === 'flat')
      return <div className={flatContainerSelectClasses}>{content}</div>;
    return content;
  };

  const getOptionContent = (option: T, selected: boolean) => {
    const content = optionContent
      ? optionContent(option)
      : getString(option[valueKey]);
    return (
      <>
        {withCheckIcon === 'start' && (
          <IconButton
            size={size}
            Icon={checkIcon ?? IconCheck}
            className={clsx(!selected && 'invisible')}
          />
        )}
        <div className="flex-1 text-left">{content}</div>
        {withCheckIcon === 'end' && (
          <IconButton
            size={size}
            Icon={checkIcon ?? IconCheck}
            className={clsx(!selected && 'invisible')}
          />
        )}
      </>
    );
  };

  const handleOnChange = (value: unknown) => {
    if (props.onChange) {
      // обработка onChange при controlled
      if (multiple) (props.onChange as (value: T[]) => void)(value as T[]);
      else
        (props.onChange as (value: T | null) => void)(
          clearable && props.value === value ? null : (value as T),
        );
    } else {
      // обработка onChange при uncontrolled
      if (multiple) setInternalValue(value as T[]);
      else
        setInternalValue((prev) =>
          clearable && prev === value ? null : (value as T),
        );
    }
  };

  // внутри селекта выбранные элементы списка будут искаться по id,
  // чтобы при изменении списка выбранные элементы не перестали быть выбранными,
  // т.к. по умолчанию поиск идет по ссылке на объекты
  const selected = useMemo(() => {
    const singleValue = (value: T) => {
      if (!value) return null;
      return options.find((option) => option[idKey] === value[idKey]);
    };
    const multipleValue = (value: T[]) => {
      if (!value || value.length === 0) return [];
      const ids = value.map((item) => item[idKey]);
      return options.filter((option) => {
        return ids.includes(option[idKey]);
      });
    };

    if (props.onChange) {
      // controlled
      if (multiple) return multipleValue(props.value as T[]);
      else return singleValue(props.value as T);
    } else {
      // uncontrolled
      if (multiple) return multipleValue(internalValue as T[]);
      else return singleValue(internalValue as T);
    }
  }, [idKey, internalValue, multiple, options, props.onChange, props.value]);

  return (
    <Listbox
      multiple={multiple}
      {...(props as ListboxProps)}
      value={selected}
      onChange={handleOnChange}
    >
      <ListboxButton
        ref={ref}
        className={selectButtonClasses}
        title={isError ? (errorMessage ?? 'Ошибка') : undefined}
      >
        {({ value }) => listboxButtonContent(value)}
      </ListboxButton>
      <ListboxOptions anchor="bottom" className={optionsClasses} transition>
        {options.map((option, index) => (
          <ListboxOption
            key={getString(option[idKey]) + index}
            value={option}
            className={optionClasses}
          >
            {({ selected }) => getOptionContent(option, selected)}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  );
}) as unknown as <T = DefaultT>(
  props: SelectProps<T> & { ref?: Ref<HTMLButtonElement> },
) => React.JSX.Element;

export default Select;
