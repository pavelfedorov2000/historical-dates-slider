import { styled } from 'styled-components';

import { COLORS, resetButton } from '@shared/styles';

export const List = styled.ul`
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
`;

/* Сама точка 6px, вокруг неё запас для нажатия пальцем */
export const Dot = styled.button`
  ${resetButton}

  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 24px;
  border-radius: 4px;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background-color: ${COLORS.text};
    border-radius: 50%;
    opacity: 0.4;
    transition: opacity 0.3s;
  }

  &[aria-current='true']::before {
    opacity: 1;
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.accent};
  }
`;
