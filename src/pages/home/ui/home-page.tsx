import { HistoricalDates } from '@widgets/historical-dates';
import { HISTORICAL_PERIODS } from '@entities/period';

export const HomePage = () => (
  <main>
    <HistoricalDates title="Исторические даты" periods={HISTORICAL_PERIODS} />
  </main>
);
