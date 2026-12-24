import { MEDIA_QUERIES } from '@shared/styles';

/** Длительность js-анимации: 0, если в системе включено «Уменьшить движение». */
export const getMotionDuration = (duration: number) =>
  window.matchMedia(MEDIA_QUERIES.reducedMotion).matches ? 0 : duration;
