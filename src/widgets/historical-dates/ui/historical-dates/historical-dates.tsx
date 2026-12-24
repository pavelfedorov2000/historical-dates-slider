import { useId, useState } from 'react';

import { useFadeSwitch } from '../../model';
import { AnimatedYear } from '../animated-year';
import { EventsSlider } from '../events-slider';
import { PeriodCircle } from '../period-circle';
import { PeriodControls } from '../period-controls';
import type { THistoricalDatesProps } from './historical-dates.props';
import * as S from './historical-dates.styles';

import { useMediaQuery } from '@shared/hooks';
import { MEDIA_QUERIES } from '@shared/styles';

export const HistoricalDates = ({ title, periods, ...props }: THistoricalDatesProps) => {
  const titleId = useId();
  const isDesktop = useMediaQuery(MEDIA_QUERIES.desktop);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Список отрезков может прийти короче прежнего
  const activeIndex = Math.min(selectedIndex, periods.length - 1);
  const activePeriod = periods[activeIndex] ?? periods[0];
  const { ref: eventsRef, displayedValue: displayedPeriod } = useFadeSwitch<
    HTMLDivElement,
    typeof activePeriod
  >(activePeriod);

  return (
    <S.Section aria-labelledby={titleId} {...props}>
      <S.Container>
        <S.Title id={titleId}>{title}</S.Title>

        <S.Status aria-live="polite">
          {`${activePeriod.title}: ${activePeriod.startYear}–${activePeriod.endYear}`}
        </S.Status>

        <S.Years aria-hidden="true">
          <AnimatedYear value={activePeriod.startYear} />
          <AnimatedYear value={activePeriod.endYear} />
        </S.Years>

        {isDesktop && (
          <PeriodCircle periods={periods} activeIndex={activeIndex} onSelect={setSelectedIndex} />
        )}

        <PeriodControls periods={periods} activeIndex={activeIndex} onSelect={setSelectedIndex} />

        <S.Events ref={eventsRef}>
          {!isDesktop && <S.PeriodTitle>{displayedPeriod.title}</S.PeriodTitle>}
          <EventsSlider key={displayedPeriod.id} events={displayedPeriod.events} />
        </S.Events>
      </S.Container>
    </S.Section>
  );
};
