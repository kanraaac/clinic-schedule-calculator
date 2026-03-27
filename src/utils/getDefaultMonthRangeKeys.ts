import { toLocalDateKey } from './toLocalDateKey';

/**
 * 기준이 되는 날짜가 속한 달의 1일~말일 범위 키를 반환합니다.
 */
export function getDefaultMonthRangeKeys(reference: Date = new Date()): { start: string; end: string } {
  try {
    const y = reference.getFullYear();
    const m = reference.getMonth();
    const start = new Date(y, m, 1);
    const end = new Date(y, m + 1, 0);
    return { start: toLocalDateKey(start), end: toLocalDateKey(end) };
  } catch (error) {
    console.error('[getDefaultMonthRangeKeys] Failed.', error);
    const fallback = new Date();
    return { start: toLocalDateKey(fallback), end: toLocalDateKey(fallback) };
  }
}
