import type { ComponentPropsWithoutRef } from 'react';

import type { TPeriods } from '@entities/period';

export type TPeriodControlsProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'onSelect'
> & {
  periods: TPeriods;
  activeIndex: number;
  onSelect: (index: number) => void;
};
