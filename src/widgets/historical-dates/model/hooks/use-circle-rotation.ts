import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import { ANGLE_UNIT, ANIMATION_DURATIONS, CIRCLE_ROTATION_VARIABLE } from '../../config';
import { getCircleRotation, getNearestRotation } from '../../lib';

import { getMotionDuration } from '@shared/lib';

/** Поворачивает окружность к активной точке кратчайшим путём через CSS-переменную. */
export const useCircleRotation = <TElement extends HTMLElement>(
  activeIndex: number,
  count: number,
) => {
  const ref = useRef<TElement>(null);
  const [initialRotation] = useState(() => getCircleRotation(activeIndex, count));
  const rotationRef = useRef(initialRotation);

  useGSAP(
    () => {
      rotationRef.current = getNearestRotation(
        rotationRef.current,
        getCircleRotation(activeIndex, count),
      );

      gsap.to(ref.current, {
        [CIRCLE_ROTATION_VARIABLE]: `${rotationRef.current}${ANGLE_UNIT}`,
        duration: getMotionDuration(ANIMATION_DURATIONS.period),
        ease: 'power2.inOut',
        overwrite: true,
      });
    },
    { dependencies: [activeIndex, count] },
  );

  return { ref, initialRotation };
};
