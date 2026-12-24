import { styled } from 'styled-components';

import { COLORS, fluid, FONTS, MEDIA, visuallyHidden } from '@shared/styles';

export const Section = styled.section`
  background-color: ${COLORS.background};
  color: ${COLORS.text};
  font-family: ${FONTS.text};

  &,
  & *,
  & *::before,
  & *::after {
    box-sizing: border-box;
  }
`;

export const Container = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 568px;
  padding: 59px 20px 13px;

  ${MEDIA.desktop} {
    /* В макете блок сдвинут вправо: 320px слева и 160px справа */
    --container-width: min(75%, 1440px);

    width: var(--container-width);
    min-height: ${fluid(1080)};
    margin-left: calc((100% - var(--container-width)) * 2 / 3);
    padding: ${fluid(170)} calc(${fluid(80)} - 1px) ${fluid(60)};
    border: solid ${COLORS.line};
    border-width: 0 1px;

    /* Вертикальная и горизонтальная линии через центр окружности */
    &::before,
    &::after {
      content: '';
      position: absolute;
      background-color: ${COLORS.line};
    }

    &::before {
      top: 0;
      bottom: 0;
      left: 50%;
      width: 1px;
    }

    &::after {
      top: ${fluid(480)};
      right: 0;
      left: 0;
      height: 1px;
    }
  }
`;

export const Title = styled.h2`
  position: relative;
  max-width: 6.4em;
  margin: 0;
  font-weight: 700;
  font-size: 20px;
  line-height: 1.2;

  ${MEDIA.desktop} {
    /* Место под две строки, чтобы короткий заголовок не сдвигал блок ниже */
    min-height: 2.4em;
    font-size: ${fluid(56)};

    &::before {
      content: '';
      position: absolute;
      top: ${fluid(7)};
      left: calc(${fluid(80)} * -1);
      width: 5px;
      height: ${fluid(120)};
      background-image: linear-gradient(${COLORS.accent} -5%, ${COLORS.fuchsia} 85%);
    }
  }
`;

export const Status = styled.p`
  ${visuallyHidden}
`;

export const Years = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.46em;
  margin-top: 56px;
  font-weight: 700;
  font-size: clamp(56px, 17.5vw, 100px);
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
  letter-spacing: -0.02em;
  white-space: nowrap;

  & > :first-child {
    color: ${COLORS.accent};
  }

  & > :last-child {
    color: ${COLORS.fuchsiaLight};
  }

  ${MEDIA.desktop} {
    position: absolute;
    top: ${fluid(387)};
    right: ${fluid(36)};
    left: 0;
    margin-top: 0;
    font-size: ${fluid(200)};
    line-height: 0.8;
    pointer-events: none;

    & > :first-child {
      color: ${COLORS.iris};
    }

    & > :last-child {
      color: ${COLORS.fuchsia};
    }
  }
`;

export const Events = styled.div`
  margin-top: 17px;

  ${MEDIA.desktop} {
    position: relative;
    margin-top: ${fluid(56)};
  }
`;

export const PeriodTitle = styled.p`
  margin: 0 0 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid ${COLORS.border};
  font-weight: 700;
  font-size: 14px;
  line-height: 20px;
`;
