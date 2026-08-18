import React from 'react';
import { IconX } from '@tabler/icons-react';
import type { ComponentSize } from '../../types/common.interface';
import IconContainerInsideElement from '../IconContainerInsideElement/IconContainerInsideElement';

interface Props {
  size: ComponentSize;
  clear?: () => void;
}

const ClearButton = ({ size, clear }: Props) => {
  return (
    <IconContainerInsideElement
      size={size}
      Icon={IconX}
      onClick={clear}
      className="cursor-pointer"
    />
  );
};

export default ClearButton;
