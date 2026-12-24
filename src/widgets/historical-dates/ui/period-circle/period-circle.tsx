import { ANGLE_UNIT, CIRCLE_ROTATION_VARIABLE, POINT_ANGLE_VARIABLE } from '../../config';
import { getPointAngle } from '../../lib';
import { useCircleRotation } from '../../model';
import type { TPeriodCircleProps } from './period-circle.props';
import * as S from './period-circle.styles';

export const PeriodCircle = ({ periods, activeIndex, onSelect, ...props }: TPeriodCircleProps) => {
  const { ref, initialRotation } = useCircleRotation<HTMLUListElement>(activeIndex, periods.length);

  return (
    <S.Circle
      ref={ref}
      aria-label="Временные отрезки"
      style={{ [CIRCLE_ROTATION_VARIABLE]: `${initialRotation}${ANGLE_UNIT}` }}
      {...props}
    >
      {periods.map(({ id, title }, index) => (
        <S.Item
          key={id}
          style={{ [POINT_ANGLE_VARIABLE]: `${getPointAngle(index, periods.length)}${ANGLE_UNIT}` }}
        >
          <S.Point
            type="button"
            aria-label={title}
            aria-current={index === activeIndex}
            onClick={() => onSelect(index)}
          >
            <S.PointNumber>{index + 1}</S.PointNumber>
            <S.PointTitle>{title}</S.PointTitle>
          </S.Point>
        </S.Item>
      ))}
    </S.Circle>
  );
};
