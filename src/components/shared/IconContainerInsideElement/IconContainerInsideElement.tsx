import clsx from 'clsx';
import React from 'react';
import type { ComponentSize, SvgComponent } from '../../types/common.interface';
import '../../styles/variants.css';

interface Props {
  size: ComponentSize;
  Icon?: SvgComponent;
  onClick?: (e: React.MouseEvent | React.TouchEvent) => void;
  onPointerDown?: (e: React.PointerEvent) => void;
  className?: string;
}

const IconContainerInsideElement = ({
  size,
  Icon,
  onClick,
  onPointerDown,
  className,
}: Props) => {
  const classes = clsx(
    {
      'uib-icon-sm': size === 'sm',
      'uib-icon-md': size === 'md',
      'uib-icon-lg': size === 'lg',
      'uib-icon-xl': size === 'xl',
    },
    'shrink-0 p-1',
  );

  return (
    <div
      className={clsx(classes, className)}
      onClick={onClick}
      onPointerDown={onPointerDown}
    >
      {Icon && <Icon className="w-full h-full" />}
    </div>
  );
};

export default IconContainerInsideElement;
