/**
 * 한 주에 속한 날짜들을 월~일 고정 7열 배열에 배치합니다. (월=0 ... 일=6)
 */
export function mapWeekToMondayColumns(weekDays: Date[]): (Date | null)[] {
  try {
    const columns: (Date | null)[] = Array.from({ length: 7 }, () => null);
    for (const day of weekDays) {
      const col = (day.getDay() + 6) % 7;
      columns[col] = day;
    }
    return columns;
  } catch (error) {
    console.error('[mapWeekToMondayColumns] Failed.', error);
    return Array.from({ length: 7 }, () => null);
  }
}
