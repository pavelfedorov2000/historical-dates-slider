import { css, styled } from 'styled-components';
import { Swiper } from 'swiper/react';

import { ArrowButton } from '@shared/ui';
import { COLORS, fluid, FONTS, MEDIA } from '@shared/styles';

export const Slider = styled.div`
  position: relative;
`;

export const Track = styled(Swiper)`
  /* На мобильных слайды уходят за правый край экрана */
  margin-right: -20px;

  .swiper-slide {
    width: 166px;
    height: auto;
    opacity: 0.4;
    transition: opacity 0.3s;
  }

  .swiper-slide-fully-visible {
    opacity: 1;
  }

  ${MEDIA.desktop} {
    margin-right: 0;

    .swiper-slide {
      width: ${fluid(320, 220)};
      opacity: 1;
    }
  }
`;

export const EventYear = styled.h3`
  margin: 0 0 15px;
  color: ${COLORS.accent};
  font-weight: 400;
  font-size: 16px;
  font-family: ${FONTS.accent};
  line-height: 1.2;

  ${MEDIA.desktop} {
    font-size: ${fluid(25, 18)};
  }
`;

export const EventDescription = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.45;

  ${MEDIA.desktop} {
    font-size: ${fluid(20, 14)};
    line-height: 1.5;
  }
`;

const sideButton = css`
  position: absolute;
  top: ${fluid(41, 28)};
  z-index: 1;
`;

export const PrevButton = styled(ArrowButton)`
  ${sideButton}

  left: calc(${fluid(60)} * -1);
`;

export const NextButton = styled(ArrowButton)`
  ${sideButton}

  right: calc(${fluid(40)} * -1);
`;
