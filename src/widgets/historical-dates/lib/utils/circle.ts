import { ACTIVE_POINT_ANGLE, FULL_TURN } from '../../config';

/** Точки стоят на равном расстоянии друг от друга при любом количестве. */
export const getPointAngle = (index: number, count: number) => (FULL_TURN / count) * index;

/** Поворот окружности, при котором точка `index` оказывается на месте активной. */
export const getCircleRotation = (index: number, count: number) =>
  ACTIVE_POINT_ANGLE - getPointAngle(index, count);

/** Ближайший к `current` угол, равный `target` с точностью до полного оборота. */
export const getNearestRotation = (current: number, target: number) =>
  target + Math.round((current - target) / FULL_TURN) * FULL_TURN;
