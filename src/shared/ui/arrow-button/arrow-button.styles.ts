import { css, styled } from 'styled-components';

import { ARROW_BUTTON_DIRECTIONS } from './constants';
import type { TArrowButtonDirection, TArrowButtonVariant } from './types';

import { COLORS, fluid, MEDIA, resetButton } from '@shared/styles';

const variantStyles = {
  outlined: css`
    width: 25px;
    height: 25px;
    border: 1px solid ${COLORS.outline};
    color: ${COLORS.text};

    &:disabled {
      opacity: 0.5;
    }

    ${MEDIA.hover} {
      &:hover:not(:disabled) {
        background-color: ${COLORS.white};
      }
    }

    ${MEDIA.desktop} {
      width: ${fluid(50, 36)};
      height: ${fluid(50, 36)};
    }
  `,
  filled: css`
    width: 40px;
    height: 40px;
    background-color: ${COLORS.white};
    box-shadow: 0 0 15px ${COLORS.shadow};
    color: ${COLORS.accent};

    &:disabled {
      opacity: 0;
      visibility: hidden;
    }

    ${MEDIA.desktop} {
      width: ${fluid(40, 32)};
      height: ${fluid(40, 32)};
    }
  `,
} satisfies Record<TArrowButtonVariant, ReturnType<typeof css>>;

export const Button = styled.button<{ $variant: TArrowButtonVariant }>`
  ${resetButton}

  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition:
    background-color 0.3s,
    opacity 0.3s,
    visibility 0.3s;

  &:disabled {
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.accent};
    outline-offset: 2px;
  }

  ${({ $variant }) => variantStyles[$variant]}
`;

export const Icon = styled.svg<{ $direction: TArrowButtonDirection }>`
  height: 28%;
  overflow: visible;
  transform: ${({ $direction }) =>
    $direction === ARROW_BUTTON_DIRECTIONS.prev ? 'scaleX(-1)' : 'none'};
`;
