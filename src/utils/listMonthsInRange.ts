import { parseLocalDateKey, toLocalDateKey } from './toLocalDateKey';

export type YearMonth = { year: number; month: number };

/**
 * 선택한 시작~종료일이 걸치는 모든 연-월을 순서대로 반환합니다.
 */
export function listMonthsInRange(rangeStartKey: string, rangeEndKey: string): YearMonth[] {
  try {
    const start = parseLocalDateKey(rangeStartKey);
    const end = parseLocalDateKey(rangeEndKey);
    if (!start || !end || start.getTime() > end.getTime()) {
      console.error('[listMonthsInRange] Invalid range.', { rangeStartKey, rangeEndKey });
      return [];
    }

    const months: YearMonth[] = [];
    const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
    const endMonth = new Date(end.getFullYear(), end.getMonth(), 1);

    while (cursor.getTime() <= endMonth.getTime()) {
      months.push({ year: cursor.getFullYear(), month: cursor.getMonth() + 1 });
      cursor.setMonth(cursor.getMonth() + 1);
    }

    return months;
  } catch (error) {
    console.error('[listMonthsInRange] Unexpected error.', error);
    return [];
  }
}

/**
 * 연·월에 대해 1일~말일 Date 목록을 만들고, 범위 밖 날짜는 제외합니다.
 */
export function enumerateMonthDaysClipped(
  year: number,
  month: number,
  rangeStartKey: string,
  rangeEndKey: string,
): Date[] {
  try {
    const rangeStart = parseLocalDateKey(rangeStartKey);
    const rangeEnd = parseLocalDateKey(rangeEndKey);
    if (!rangeStart || !rangeEnd) return [];

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);

    const days: Date[] = [];
    for (let d = new Date(start); d.getTime() <= end.getTime(); d.setDate(d.getDate() + 1)) {
      const current = new Date(d);
      const key = toLocalDateKey(current);
      if (key >= rangeStartKey && key <= rangeEndKey) {
        days.push(current);
      }
    }
    return days;
  } catch (error) {
    console.error('[enumerateMonthDaysClipped] Unexpected error.', error);
    return [];
  }
}
