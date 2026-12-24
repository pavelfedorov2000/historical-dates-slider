import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import { ANIMATION_DURATIONS } from '../../config';

import { getMotionDuration } from '@shared/lib';

/** Плавно пересчитывает число в элементе `ref`, не вызывая рендер на каждый кадр. */
export const useAnimatedNumber = <TElement extends HTMLElement>(value: number) => {
  const ref = useRef<TElement>(null);
  // React рендерит только начальное значение, дальше текстом управляет gsap
  const [initialValue] = useState(value);

  useGSAP(
    () => {
      gsap.to(ref.current, {
        textContent: value,
        snap: { textContent: 1 },
        duration: getMotionDuration(ANIMATION_DURATIONS.period),
        ease: 'power2.out',
        overwrite: true,
      });
    },
    { dependencies: [value] },
  );

  return { ref, initialValue };
};
