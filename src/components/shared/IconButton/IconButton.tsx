import React from 'react';
import type { ComponentSize, SvgComponent } from '../../types/common.interface';
import IconContainerInsideElement from '../IconContainerInsideElement/IconContainerInsideElement';

interface Props {
  size: ComponentSize;
  onClick?: (e: React.MouseEvent | React.TouchEvent) => void;
  onPointerDown?: (e: React.PointerEvent) => void;
  Icon?: SvgComponent;
  className?: string;
}

const IconButton = ({
  size,
  onClick,
  onPointerDown,
  Icon,
  className,
}: Props) => {
  return (
    <IconContainerInsideElement
      size={size}
      Icon={Icon}
      onClick={onClick}
      onPointerDown={onPointerDown}
      className={className}
    />
  );
};

export default IconButton;
