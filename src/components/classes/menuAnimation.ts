import clsx from 'clsx';

export const menuAnimation = clsx(
  'transition-all data-closed:opacity-0 data-closed:scale-y-20',
  'origin-top data-enter:duration-100 data-enter:data-closed:scale-y-full',
  'data-leave:duration-300 data-leave:data-closed:scale-y-20',
);
