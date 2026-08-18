import React from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import type { ComponentSize } from '../../types/common.interface';
import IconContainerInsideElement from '../IconContainerInsideElement/IconContainerInsideElement';
import clsx from 'clsx';

interface Props {
  size: ComponentSize;
  onClick?: () => void;
  className?: string;
}

const ChevronButton = ({ size, onClick, className }: Props) => {
  return (
    <IconContainerInsideElement
      size={size}
      Icon={IconChevronDown}
      onClick={onClick}
      className={clsx(className, 'cursor-pointer')}
    />
  );
};

export default ChevronButton;
