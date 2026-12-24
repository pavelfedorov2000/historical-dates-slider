import type { TArrowButtonProps } from './arrow-button.props';
import * as S from './arrow-button.styles';

export const ArrowButton = ({ direction, variant, ...props }: TArrowButtonProps) => (
  <S.Button type="button" $variant={variant} {...props}>
    <S.Icon viewBox="0 0 8 14" fill="none" aria-hidden="true" $direction={direction}>
      <path
        d="M1 1L7 7L1 13"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </S.Icon>
  </S.Button>
);
