/**
 * 로컬 달력 기준 YYYY-MM-DD 키로 변환합니다.
 */
export function toLocalDateKey(date: Date): string {
  try {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  } catch (error) {
    console.error('[toLocalDateKey] Failed.', error);
    return '1970-01-01';
  }
}

/**
 * 'YYYY-MM-DD' 문자열을 로컬 Date(자정)로 파싱합니다.
 */
export function parseLocalDateKey(key: string): Date | null {
  try {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key.trim());
    if (!match) {
      console.error('[parseLocalDateKey] Invalid key.', { key });
      return null;
    }
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    const parsed = new Date(y, m - 1, d);
    if (Number.isNaN(parsed.getTime())) {
      console.error('[parseLocalDateKey] Invalid date.', { key });
      return null;
    }
    return parsed;
  } catch (error) {
    console.error('[parseLocalDateKey] Unexpected error.', error);
    return null;
  }
}
