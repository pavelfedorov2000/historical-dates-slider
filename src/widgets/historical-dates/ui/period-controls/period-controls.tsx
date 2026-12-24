import { formatCounter } from '../../lib';
import type { TPeriodControlsProps } from './period-controls.props';
import * as S from './period-controls.styles';

import { ARROW_BUTTON_DIRECTIONS, ARROW_BUTTON_VARIANTS, ArrowButton } from '@shared/ui';
import { useMediaQuery } from '@shared/hooks';
import { MEDIA_QUERIES } from '@shared/styles';

export const PeriodControls = ({
  periods,
  activeIndex,
  onSelect,
  ...props
}: TPeriodControlsProps) => {
  const isDesktop = useMediaQuery(MEDIA_QUERIES.desktop);

  return (
    <S.Controls {...props}>
      <S.Counter>{`${formatCounter(activeIndex + 1)}/${formatCounter(periods.length)}`}</S.Counter>

      <S.Buttons>
        <ArrowButton
          aria-label="Предыдущий отрезок"
          direction={ARROW_BUTTON_DIRECTIONS.prev}
          variant={ARROW_BUTTON_VARIANTS.outlined}
          disabled={activeIndex === 0}
          onClick={() => onSelect(activeIndex - 1)}
        />
        <ArrowButton
          aria-label="Следующий отрезок"
          direction={ARROW_BUTTON_DIRECTIONS.next}
          variant={ARROW_BUTTON_VARIANTS.outlined}
          disabled={activeIndex === periods.length - 1}
          onClick={() => onSelect(activeIndex + 1)}
        />
      </S.Buttons>

      {!isDesktop && <S.Dots periods={periods} activeIndex={activeIndex} onSelect={onSelect} />}
    </S.Controls>
  );
};
