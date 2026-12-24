import type { ComponentPropsWithoutRef } from 'react';

import type { TPeriods } from '@entities/period';

export type THistoricalDatesProps = Omit<
  ComponentPropsWithoutRef<'section'>,
  'children' | 'title'
> & {
  title: string;
  periods: TPeriods;
};
