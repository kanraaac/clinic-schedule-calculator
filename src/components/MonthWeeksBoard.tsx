import type { TimeSlotRow } from '../utils/buildTimeSlots';
import { enumerateMonthDaysClipped, type YearMonth } from '../utils/listMonthsInRange';
import { groupMonthDaysByWeek } from '../utils/groupMonthDaysByWeek';
import { mapWeekToMondayColumns } from '../utils/mapWeekToMondayColumns';
import { toLocalDateKey } from '../utils/toLocalDateKey';
import { makeSlotKey } from '../utils/slotAssignmentKey';
import type { SlotAssignmentKey } from '../types/scheduleTypes';

const WEEKDAY_LABELS = ['월', '화', '수', '목', '금', '토', '일'];

type Props = {
  ym: YearMonth;
  rangeStart: string;
  rangeEnd: string;
  slots: TimeSlotRow[];
  slotWeights: number[];
  assignments: Record<SlotAssignmentKey, string | null>;
  selectedStaff: string | null;
  isErasing: boolean;
  onAssign: (key: SlotAssignmentKey, nextValue: string | null) => void;
};

/**
 * 한 달(기간과 교집합된 일자)을 주 단위로 나누고, 30분 격자로 배정 UI를 제공합니다.
 */
export function MonthWeeksBoard({
  ym,
  rangeStart,
  rangeEnd,
  slots,
  slotWeights,
  assignments,
  selectedStaff,
  isErasing,
  onAssign,
}: Props) {
  const days = enumerateMonthDaysClipped(ym.year, ym.month, rangeStart, rangeEnd);
  const weeks = groupMonthDaysByWeek(days);

  const title = `${ym.year}년 ${ym.month}월`;

  return (
    <section className="monthBlock">
      <header className="monthHeader">
        <h2>{title}</h2>
        <p className="hint">
          08:30~21:00 · 30분 단위 · 슬롯 가중치는 점심/1.5배 설정을 반영합니다.
        </p>
      </header>

      {weeks.length === 0 ? (
        <p className="hint">선택한 기간과 겹치는 날짜가 없습니다.</p>
      ) : null}

      {weeks.map((weekDays) => {
        const columns = mapWeekToMondayColumns(weekDays);
        const monday = columns.find((d) => d !== null) ?? weekDays[0];
        const weekTitle = monday ? `${toLocalDateKey(monday)} 시작 주` : '주';

        return (
          <div key={weekTitle} className="weekWrap">
            <div className="weekTitle">{weekTitle}</div>
            <div className="gridScroll">
              <table className="scheduleGrid">
                <thead>
                  <tr>
                    <th className="timeCol">시간</th>
                    {WEEKDAY_LABELS.map((label, index) => {
                      const day = columns[index];
                      const headerLabel = day ? `${label} ${day.getDate()}일` : label;
                      return (
                        <th key={`${weekTitle}-${label}`} className={day ? 'dayTh' : 'dayTh muted'}>
                          {headerLabel}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {slots.map((slot) => {
                    const weight = slotWeights[slot.slotIndex] ?? 0;
                    return (
                      <tr key={slot.slotIndex}>
                        <td className="timeCol">
                          <div className="timeLabel">{slot.label}</div>
                          <div className="weightPill">{weight <= 0 ? '휴게' : `${Math.round(weight * 100) / 100}h`}</div>
                        </td>
                        {columns.map((day, dayIndex) => {
                          if (!day) {
                            return (
                              <td key={`${slot.slotIndex}-empty-${dayIndex}`} className="cell disabled">
                                —
                              </td>
                            );
                          }

                          const dateKey = toLocalDateKey(day);
                          const key = makeSlotKey(dateKey, slot.slotIndex);
                          const value = assignments[key] ?? null;

                          const isClickable = weight > 0;
                          const cellClasses = ['cell'];
                          if (!isClickable) cellClasses.push('disabled');
                          else cellClasses.push('clickable');

                          return (
                            <td key={key} className={cellClasses.join(' ')}>
                              <button
                                type="button"
                                className="slotButton"
                                disabled={!isClickable}
                                onClick={() => {
                                  try {
                                    if (!isClickable) return;
                                    if (isErasing) {
                                      onAssign(key, null);
                                      return;
                                    }
                                    if (!selectedStaff) return;
                                    const next = value === selectedStaff ? null : selectedStaff;
                                    onAssign(key, next);
                                  } catch (error) {
                                    console.error('[MonthWeeksBoard] Cell click failed.', error);
                                  }
                                }}
                              >
                                {value ? <span className="staffMark">{value}</span> : <span className="emptyMark">+</span>}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </section>
  );
}
