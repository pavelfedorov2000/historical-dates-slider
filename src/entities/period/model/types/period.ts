export type TPeriodEvent = {
  year: number;
  description: string;
};

export type TPeriod = {
  id: string;
  title: string;
  startYear: number;
  endYear: number;
  events: readonly TPeriodEvent[];
};

/** По условию задачи отрезков может быть от 2 до 6 — это проверяет TypeScript. */
export type TPeriods =
  | readonly [TPeriod, TPeriod]
  | readonly [TPeriod, TPeriod, TPeriod]
  | readonly [TPeriod, TPeriod, TPeriod, TPeriod]
  | readonly [TPeriod, TPeriod, TPeriod, TPeriod, TPeriod]
  | readonly [TPeriod, TPeriod, TPeriod, TPeriod, TPeriod, TPeriod];
