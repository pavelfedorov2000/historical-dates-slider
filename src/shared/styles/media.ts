export const MEDIA_QUERIES = {
  desktop: '(min-width: 1024px)',
  hover: '(hover: hover)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
} as const;

/** Для шаблонов styled-components: `${MEDIA.desktop} { … }` */
export const MEDIA = {
  desktop: `@media ${MEDIA_QUERIES.desktop}`,
  hover: `@media ${MEDIA_QUERIES.hover}`,
  reducedMotion: `@media ${MEDIA_QUERIES.reducedMotion}`,
} as const;
