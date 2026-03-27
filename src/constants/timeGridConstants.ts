/** 아침 스케줄 시작(분): 08:30 */
export const SCHEDULE_DAY_START_MINUTES = 8 * 60 + 30;

/** 일일 스케줄 종료(분): 21:00 (마지막 슬롯은 20:30~21:00) */
export const SCHEDULE_DAY_END_MINUTES = 21 * 60;

/** 슬롯 길이(분) */
export const SLOT_STEP_MINUTES = 30;

/** 가산 근무 배율 */
export const PREMIUM_WORK_MULTIPLIER = 1.5;

/** 기본 점심(표시/계산 기본값) */
export const DEFAULT_LUNCH: { start: string; end: string } = {
  start: '12:00',
  end: '13:00',
};

/** 기본 1.5배 구간(예: 저녁 피크) */
export const DEFAULT_PREMIUM: { start: string; end: string } = {
  start: '18:00',
  end: '21:00',
};
