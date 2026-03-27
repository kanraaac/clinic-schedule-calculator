/** 스케줄 격자 한 칸을 식별하는 키 (`YYYY-MM-DD::slotIndex`) */
export type SlotAssignmentKey = string;

/** 점심/가산근무 등 시간 구간 설정(분 단계는 parse 단계에서 처리) */
export type TimeRangeConfig = {
  start: string;
  end: string;
};
