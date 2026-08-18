import type { ComponentType, SVGProps } from 'react';

export type ComponentSize = 'sm' | 'md' | 'lg' | 'xl';
export type ComponentVariant = 'solid' | 'outline' | 'flat' | 'ghost';
export type ComponentColor = 'primary' | 'secondary' | 'danger' | 'gray';
export type SvgComponent = ComponentType<SVGProps<SVGSVGElement>>;
