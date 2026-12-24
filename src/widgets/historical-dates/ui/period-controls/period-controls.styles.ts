import { styled } from 'styled-components';

import { PeriodDots } from '../period-dots';

import { fluid, MEDIA } from '@shared/styles';

export const Controls = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 11px;
  order: 1;
  margin-top: auto;
  padding-top: 16px;

  ${MEDIA.desktop} {
    gap: ${fluid(20)};
    order: 0;
    align-self: flex-start;
    margin-top: ${fluid(393)};
    padding-top: 0;
  }
`;

export const Counter = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 14px;

  ${MEDIA.desktop} {
    line-height: 18px;
  }
`;

export const Buttons = styled.div`
  display: flex;
  gap: 8px;

  ${MEDIA.desktop} {
    gap: ${fluid(20)};
  }
`;

export const Dots = styled(PeriodDots)`
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
`;
