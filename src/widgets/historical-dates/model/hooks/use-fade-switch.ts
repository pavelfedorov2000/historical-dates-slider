import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

import { ANIMATION_DURATIONS, SLIDER_SHOW_DELAY, SLIDER_SHOW_OFFSET } from '../../config';

import { getMotionDuration } from '@shared/lib';

/**
 * Меняет содержимое через затухание: прячет старое, подставляет новое и показывает его.
 * Если значение вернули до конца затухания, старое содержимое проявляется обратно.
 */
export const useFadeSwitch = <TElement extends HTMLElement, TValue>(value: TValue) => {
  const ref = useRef<TElement>(null);
  const [displayedValue, setDisplayedValue] = useState(value);

  useGSAP(
    () => {
      if (value === displayedValue) {
        gsap.to(ref.current, {
          autoAlpha: 1,
          y: 0,
          delay: getMotionDuration(SLIDER_SHOW_DELAY),
          duration: getMotionDuration(ANIMATION_DURATIONS.sliderShow),
          overwrite: true,
        });

        return;
      }

      gsap.to(ref.current, {
        autoAlpha: 0,
        duration: getMotionDuration(ANIMATION_DURATIONS.sliderHide),
        overwrite: true,
        onComplete: () => {
          gsap.set(ref.current, { y: SLIDER_SHOW_OFFSET });
          setDisplayedValue(value);
        },
      });
    },
    { dependencies: [value, displayedValue] },
  );

  return { ref, displayedValue };
};
