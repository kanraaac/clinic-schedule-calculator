import type { SlotAssignmentKey } from '../types/scheduleTypes';
import { getMondayKeyForDate } from './groupMonthDaysByWeek';
import { parseLocalDateKey } from './toLocalDateKey';
import { parseSlotKey } from './slotAssignmentKey';

export type WeeklyHoursRow = {
  weekKey: string;
  weekLabel: string;
  hoursByStaff: Map<string, number>;
};

export type MonthlyHoursRow = {
  monthKey: string;
  monthLabel: string;
  /** 월 내 포함된 주(월요일 키) 목록 — 평균 계산에 사용 */
  weekKeys: string[];
  totalByStaff: Map<string, number>;
};

/**
 * 배정 맵과 슬롯 가중치로부터 주/월 단위 인력별 누적 시간을 계산합니다.
 */
export function aggregateStaffHours(
  assignments: Record<SlotAssignmentKey, string | null>,
  slotWeights: number[],
): { weekly: WeeklyHoursRow[]; monthly: MonthlyHoursRow[] } {
  try {
    const weeklyMap = new Map<string, Map<string, number>>();
    const weeklyLabel = new Map<string, string>();

    const monthlyTotals = new Map<string, Map<string, number>>();
    const monthlyWeeks = new Map<string, Set<string>>();
    const monthlyLabel = new Map<string, string>();

    for (const [rawKey, staffRaw] of Object.entries(assignments)) {
      const staff = staffRaw?.trim();
      if (!staff) continue;

      const parsedKey = parseSlotKey(rawKey);
      if (!parsedKey) continue;

      const weight = slotWeights[parsedKey.slotIndex];
      if (weight === undefined || weight <= 0) continue;

      const date = parseLocalDateKey(parsedKey.dateKey);
      if (!date) continue;

      const mondayKey = getMondayKeyForDate(date);
      const weekLabel = `${mondayKey}주`;

      const bucket = weeklyMap.get(mondayKey) ?? new Map<string, number>();
      bucket.set(staff, (bucket.get(staff) ?? 0) + weight);
      weeklyMap.set(mondayKey, bucket);
      weeklyLabel.set(mondayKey, weekLabel);

      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = `${date.getFullYear()}년 ${date.getMonth() + 1}월`;

      const mTotal = monthlyTotals.get(monthKey) ?? new Map<string, number>();
      mTotal.set(staff, (mTotal.get(staff) ?? 0) + weight);
      monthlyTotals.set(monthKey, mTotal);
      monthlyLabel.set(monthKey, monthLabel);

      const mWeeks = monthlyWeeks.get(monthKey) ?? new Set<string>();
      mWeeks.add(mondayKey);
      monthlyWeeks.set(monthKey, mWeeks);
    }

    const weekly: WeeklyHoursRow[] = [...weeklyMap.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([weekKey, hoursByStaff]) => ({
        weekKey,
        weekLabel: weeklyLabel.get(weekKey) ?? weekKey,
        hoursByStaff,
      }));

    const monthly: MonthlyHoursRow[] = [...monthlyTotals.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([monthKey, totalByStaff]) => ({
        monthKey,
        monthLabel: monthlyLabel.get(monthKey) ?? monthKey,
        weekKeys: [...(monthlyWeeks.get(monthKey) ?? new Set<string>())].sort((a, b) => a.localeCompare(b)),
        totalByStaff,
      }));

    return { weekly, monthly };
  } catch (error) {
    console.error('[aggregateStaffHours] Failed.', error);
    return { weekly: [], monthly: [] };
  }
}
