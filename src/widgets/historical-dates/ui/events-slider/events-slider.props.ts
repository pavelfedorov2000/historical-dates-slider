import type { ComponentPropsWithoutRef } from 'react';

import type { TPeriodEvent } from '@entities/period';

export type TEventsSliderProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  events: readonly TPeriodEvent[];
};
