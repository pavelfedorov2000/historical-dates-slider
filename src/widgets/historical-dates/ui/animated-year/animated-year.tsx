import { useAnimatedNumber } from '../../model';
import type { TAnimatedYearProps } from './animated-year.props';

export const AnimatedYear = ({ value, ...props }: TAnimatedYearProps) => {
  const { ref, initialValue } = useAnimatedNumber<HTMLSpanElement>(value);

  return (
    <span ref={ref} {...props}>
      {initialValue}
    </span>
  );
};
