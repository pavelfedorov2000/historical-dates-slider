import type { ComponentPropsWithoutRef } from 'react';

export type TAnimatedYearProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  value: number;
};
