import {
  SCHEDULE_DAY_END_MINUTES,
  SCHEDULE_DAY_START_MINUTES,
  SLOT_STEP_MINUTES,
} from '../constants/timeGridConstants';

export type TimeSlotRow = {
  slotIndex: number;
  label: string;
  startMinutes: number;
  endMinutes: number;
};

/**
 * 08:30~21:00 범위를 30분 단위로 잘라 격자 행 정의 목록을 생성합니다.
 */
export function buildTimeSlots(): TimeSlotRow[] {
  try {
    const rows: TimeSlotRow[] = [];
    let slotIndex = 0;
    for (let start = SCHEDULE_DAY_START_MINUTES; start < SCHEDULE_DAY_END_MINUTES; start += SLOT_STEP_MINUTES) {
      const end = start + SLOT_STEP_MINUTES;
      const label = `${formatHHmm(start)}~${formatHHmm(end)}`;
      rows.push({ slotIndex, label, startMinutes: start, endMinutes: end });
      slotIndex += 1;
    }
    return rows;
  } catch (error) {
    console.error('[buildTimeSlots] Failed to build slot rows.', error);
    return [];
  }
}

function formatHHmm(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}
