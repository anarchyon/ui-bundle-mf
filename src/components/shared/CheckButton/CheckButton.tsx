import React from 'react';
import { IconCheck } from '@tabler/icons-react';
import type { ComponentSize } from '../../types/common.interface';
import IconContainerInsideElement from '../IconContainerInsideElement/IconContainerInsideElement';

interface Props {
  size: ComponentSize;
  checked?: boolean;
  className?: string;
}

const CheckButton = ({ size, checked, className }: Props) => {
  return (
    <IconContainerInsideElement
      size={size}
      Icon={checked ? IconCheck : undefined}
      className={className}
    />
  );
};

export default CheckButton;
