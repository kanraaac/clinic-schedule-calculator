import type { SlotAssignmentKey } from '../types/scheduleTypes';

const SEPARATOR = '::';

/**
 * 날짜 키와 슬롯 인덱스로 배정 키를 생성합니다.
 */
export function makeSlotKey(dateKey: string, slotIndex: number): SlotAssignmentKey {
  return `${dateKey}${SEPARATOR}${slotIndex}`;
}

/**
 * 배정 키를 날짜 키와 슬롯 인덱스로 분해합니다. 실패 시 null.
 */
export function parseSlotKey(key: SlotAssignmentKey): { dateKey: string; slotIndex: number } | null {
  try {
    const idx = key.lastIndexOf(SEPARATOR);
    if (idx === -1) {
      console.error('[parseSlotKey] Missing separator.', { key });
      return null;
    }
    const dateKey = key.slice(0, idx);
    const slotIndex = Number(key.slice(idx + SEPARATOR.length));
    if (!Number.isFinite(slotIndex)) {
      console.error('[parseSlotKey] Invalid slot index.', { key });
      return null;
    }
    return { dateKey, slotIndex };
  } catch (error) {
    console.error('[parseSlotKey] Unexpected error.', error);
    return null;
  }
}
