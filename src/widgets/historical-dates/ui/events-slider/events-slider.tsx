import { useState } from 'react';
import type { Swiper as TSwiper } from 'swiper';
import { SwiperSlide } from 'swiper/react';

import { SLIDER_END_OFFSETS, SLIDER_GAPS } from '../../config';
import type { TEventsSliderProps } from './events-slider.props';
import * as S from './events-slider.styles';

import { ARROW_BUTTON_DIRECTIONS, ARROW_BUTTON_VARIANTS } from '@shared/ui';
import { useMediaQuery } from '@shared/hooks';
import { MEDIA_QUERIES } from '@shared/styles';

import 'swiper/css';

export const EventsSlider = ({ events, ...props }: TEventsSliderProps) => {
  const isDesktop = useMediaQuery(MEDIA_QUERIES.desktop);
  const device = isDesktop ? 'desktop' : 'mobile';
  // Экземпляр хранится в компоненте, поэтому слайдеры соседних блоков не влияют друг на друга
  const [swiper, setSwiper] = useState<TSwiper | null>(null);
  const [edges, setEdges] = useState({ isBeginning: true, isEnd: true });

  const updateEdges = ({ isBeginning, isEnd }: TSwiper) => setEdges({ isBeginning, isEnd });

  return (
    <S.Slider {...props}>
      {isDesktop && (
        <S.PrevButton
          aria-label="Предыдущие события"
          direction={ARROW_BUTTON_DIRECTIONS.prev}
          variant={ARROW_BUTTON_VARIANTS.filled}
          disabled={edges.isBeginning}
          onClick={() => swiper?.slidePrev()}
        />
      )}

      <S.Track
        slidesPerView="auto"
        spaceBetween={SLIDER_GAPS[device]}
        slidesOffsetAfter={SLIDER_END_OFFSETS[device]}
        grabCursor
        watchSlidesProgress
        onSwiper={(instance) => {
          setSwiper(instance);
          updateEdges(instance);
        }}
        onSlideChange={updateEdges}
        onFromEdge={updateEdges}
        onToEdge={updateEdges}
        onSnapGridLengthChange={updateEdges}
      >
        {events.map(({ year, description }) => (
          <SwiperSlide key={`${year}-${description}`}>
            <S.EventYear>{year}</S.EventYear>
            <S.EventDescription>{description}</S.EventDescription>
          </SwiperSlide>
        ))}
      </S.Track>

      {isDesktop && (
        <S.NextButton
          aria-label="Следующие события"
          direction={ARROW_BUTTON_DIRECTIONS.next}
          variant={ARROW_BUTTON_VARIANTS.filled}
          disabled={edges.isEnd}
          onClick={() => swiper?.slideNext()}
        />
      )}
    </S.Slider>
  );
};
