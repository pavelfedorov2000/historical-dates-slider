import { css } from 'styled-components';

const DESKTOP_LAYOUT_WIDTH = 1920;
const VW_PER_VIEWPORT = 100;
const VW_PRECISION = 4;

/** Размер из десктопного макета: уменьшается вместе с экраном, но не меньше `min` и не больше макета. */
export const fluid = (size: number, min = 0) =>
  `clamp(${min}px, ${((size / DESKTOP_LAYOUT_WIDTH) * VW_PER_VIEWPORT).toFixed(VW_PRECISION)}vw, ${size}px)`;

export const resetButton = css`
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
`;

export const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;
