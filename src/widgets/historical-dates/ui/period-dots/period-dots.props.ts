import type { ComponentPropsWithoutRef } from 'react';

import type { TPeriods } from '@entities/period';

export type TPeriodDotsProps = Omit<ComponentPropsWithoutRef<'ul'>, 'children' | 'onSelect'> & {
  periods: TPeriods;
  activeIndex: number;
  onSelect: (index: number) => void;
};
