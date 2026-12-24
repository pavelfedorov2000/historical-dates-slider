import type { TPeriodDotsProps } from './period-dots.props';
import * as S from './period-dots.styles';

export const PeriodDots = ({ periods, activeIndex, onSelect, ...props }: TPeriodDotsProps) => (
  <S.List aria-label="Временные отрезки" {...props}>
    {periods.map(({ id, title }, index) => (
      <li key={id}>
        <S.Dot
          type="button"
          aria-label={title}
          aria-current={index === activeIndex}
          onClick={() => onSelect(index)}
        />
      </li>
    ))}
  </S.List>
);
