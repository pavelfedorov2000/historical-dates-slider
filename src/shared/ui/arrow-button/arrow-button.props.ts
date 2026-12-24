import type { ComponentPropsWithoutRef } from 'react';

import type { TArrowButtonDirection, TArrowButtonVariant } from './types';

export type TArrowButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'> & {
  'aria-label': string;
  direction: TArrowButtonDirection;
  variant: TArrowButtonVariant;
};
