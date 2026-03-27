import { toLocalDateKey } from './toLocalDateKey';

/**
 * 주 단위 묶음을 만들기 위한 월요일 키(YYYY-MM-DD)를 계산합니다.
 */
export function getMondayKeyForDate(date: Date): string {
  try {
    const copy = new Date(date);
    const day = copy.getDay();
    const offset = day === 0 ? -6 : 1 - day;
    copy.setDate(copy.getDate() + offset);
    return toLocalDateKey(copy);
  } catch (error) {
    console.error('[getMondayKeyForDate] Failed.', error);
    return toLocalDateKey(date);
  }
}

/**
 * 한 달(필터된 일자 배열)을 월요일 기준 주 그룹으로 나눕니다.
 */
export function groupMonthDaysByWeek(days: Date[]): Date[][] {
  try {
    if (days.length === 0) return [];

    const sorted = [...days].sort((a, b) => a.getTime() - b.getTime());
    const map = new Map<string, Date[]>();

    for (const day of sorted) {
      const mondayKey = getMondayKeyForDate(day);
      const bucket = map.get(mondayKey) ?? [];
      bucket.push(day);
      map.set(mondayKey, bucket);
    }

    return [...map.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([, value]) => value);
  } catch (error) {
    console.error('[groupMonthDaysByWeek] Failed.', error);
    return [];
  }
}
