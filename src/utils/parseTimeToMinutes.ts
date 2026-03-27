/**
 * 'HH:mm' 문자열을 자정 기준 분 단위 정수로 변환합니다.
 * 잘못된 입력이면 null을 반환하고 콘솔에 디버그 로그를 남깁니다.
 */
export function parseTimeToMinutes(value: string): number | null {
  try {
    const trimmed = value.trim();
    const match = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(trimmed);
    if (!match) {
      console.error('[parseTimeToMinutes] Invalid time format.', { value });
      return null;
    }
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (
      Number.isNaN(hours) ||
      Number.isNaN(minutes) ||
      hours < 0 ||
      hours > 23 ||
      minutes < 0 ||
      minutes > 59
    ) {
      console.error('[parseTimeToMinutes] Time out of range.', { value, hours, minutes });
      return null;
    }
    return hours * 60 + minutes;
  } catch (error) {
    console.error('[parseTimeToMinutes] Unexpected error.', error);
    return null;
  }
}
