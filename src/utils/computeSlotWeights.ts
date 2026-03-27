import { PREMIUM_WORK_MULTIPLIER } from '../constants/timeGridConstants';
import type { TimeRangeConfig } from '../types/scheduleTypes';
import { parseTimeToMinutes } from './parseTimeToMinutes';
import type { TimeSlotRow } from './buildTimeSlots';

/**
 * 한 슬롯(30분)의 '가중 근무시간'을 계산합니다.
 * - 점심 구간 중심이면 0시간
 * - 그 외 1.5배 구간 중심이면 0.5h * 배율
 * - 그 외 0.5h
 */
export function computeWeightedHoursForSlot(
  slot: TimeSlotRow,
  lunch: TimeRangeConfig,
  premium: TimeRangeConfig,
): number {
  try {
    const lunchStart = parseTimeToMinutes(lunch.start);
    const lunchEnd = parseTimeToMinutes(lunch.end);
    const premiumStart = parseTimeToMinutes(premium.start);
    const premiumEnd = parseTimeToMinutes(premium.end);

    const mid = (slot.startMinutes + slot.endMinutes) / 2;

    if (
      lunchStart !== null &&
      lunchEnd !== null &&
      lunchEnd > lunchStart &&
      mid >= lunchStart &&
      mid < lunchEnd
    ) {
      return 0;
    }

    const baseHours = (slot.endMinutes - slot.startMinutes) / 60;

    if (
      premiumStart !== null &&
      premiumEnd !== null &&
      premiumEnd > premiumStart &&
      mid >= premiumStart &&
      mid < premiumEnd
    ) {
      return baseHours * PREMIUM_WORK_MULTIPLIER;
    }

    return baseHours;
  } catch (error) {
    console.error('[computeWeightedHoursForSlot] Failed.', error);
    return 0;
  }
}

/**
 * 모든 시간 행에 대한 가중치(시간) 배열을 만듭니다.
 */
export function buildSlotWeightVector(slots: TimeSlotRow[], lunch: TimeRangeConfig, premium: TimeRangeConfig): number[] {
  try {
    return slots.map((row) => computeWeightedHoursForSlot(row, lunch, premium));
  } catch (error) {
    console.error('[buildSlotWeightVector] Failed.', error);
    return slots.map(() => 0);
  }
}
