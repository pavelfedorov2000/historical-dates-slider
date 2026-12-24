import { css, styled } from 'styled-components';

import { ANIMATION_DURATIONS, CIRCLE_ROTATION_VARIABLE, POINT_ANGLE_VARIABLE } from '../../config';

import { COLORS, fluid, MEDIA, resetButton } from '@shared/styles';

const POINT_SIZE = fluid(56, 40);

export const Circle = styled.ul`
  --circle-size: ${fluid(530)};

  position: absolute;
  top: ${fluid(215)};
  left: calc(50% - var(--circle-size) / 2);
  z-index: 1;
  width: var(--circle-size);
  height: var(--circle-size);
  margin: 0;
  padding: 0;
  border: 1px solid ${COLORS.circle};
  border-radius: 50%;
  list-style: none;
  pointer-events: none;
`;

export const Item = styled.li`
  --angle: calc(var(${POINT_ANGLE_VARIABLE}) + var(${CIRCLE_ROTATION_VARIABLE}));

  position: absolute;
  top: calc(50% - ${POINT_SIZE} / 2);
  left: calc(50% - ${POINT_SIZE} / 2);
  width: ${POINT_SIZE};
  height: ${POINT_SIZE};

  /* Второй поворот возвращает точку в вертикальное положение */
  transform: rotate(var(--angle)) translateX(calc(var(--circle-size) / 2))
    rotate(calc(var(--angle) * -1));
`;

export const PointNumber = styled.span`
  position: relative;
  opacity: 0;
  transition: opacity 0.3s;
`;

export const PointTitle = styled.span`
  position: absolute;
  top: 50%;
  left: calc(100% + ${fluid(20, 12)});
  font-weight: 700;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-50%);
  transition:
    opacity 0.3s,
    visibility 0.3s;
`;

const openedPoint = css`
  &::before {
    background-color: ${COLORS.background};
    border-color: ${COLORS.point};
    transform: none;
  }

  ${PointNumber} {
    opacity: 1;
  }
`;

export const Point = styled.button`
  ${resetButton}

  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  font-size: ${fluid(20, 14)};
  line-height: 1.5;
  pointer-events: auto;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-color: ${COLORS.text};
    border: 1px solid ${COLORS.text};
    border-radius: 50%;
    transform: scale(0.107);
    transition:
      transform 0.3s,
      background-color 0.3s,
      border-color 0.3s;
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.accent};
    outline-offset: 2px;

    ${openedPoint}
  }

  ${MEDIA.hover} {
    &:hover {
      ${openedPoint}
    }
  }

  &[aria-current='true'] {
    ${openedPoint}

    /* Название появляется, когда точка доехала до места */
    ${PointTitle} {
      opacity: 1;
      visibility: visible;
      transition-delay: ${ANIMATION_DURATIONS.period}s;
    }
  }
`;
