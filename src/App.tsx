import { useCallback, useMemo, useState } from 'react';

import { DateRangeControls } from './components/DateRangeControls';
import { HoursSummaryTables } from './components/HoursSummaryTables';
import { MonthWeeksBoard } from './components/MonthWeeksBoard';
import { ScheduleSettingsPanel } from './components/ScheduleSettingsPanel';
import { StaffSelectorToolbar } from './components/StaffSelectorToolbar';
import { DEFAULT_LUNCH, DEFAULT_PREMIUM } from './constants/timeGridConstants';
import type { SlotAssignmentKey } from './types/scheduleTypes';
import type { TimeRangeConfig } from './types/scheduleTypes';
import { aggregateStaffHours } from './utils/aggregateStaffHours';
import { buildTimeSlots } from './utils/buildTimeSlots';
import { buildSlotWeightVector } from './utils/computeSlotWeights';
import { getDefaultMonthRangeKeys } from './utils/getDefaultMonthRangeKeys';
import { listMonthsInRange } from './utils/listMonthsInRange';

/**
 * 앱 루트: 기간·근무계산 규칙·인력 배정 상태를 묶고 하위 패널에 전달합니다.
 */
export default function App() {
  const defaultRange = useMemo(() => getDefaultMonthRangeKeys(new Date()), []);
  const [rangeStart, setRangeStart] = useState(defaultRange.start);
  const [rangeEnd, setRangeEnd] = useState(defaultRange.end);

  const [lunch, setLunch] = useState<TimeRangeConfig>(DEFAULT_LUNCH);
  const [premium, setPremium] = useState<TimeRangeConfig>(DEFAULT_PREMIUM);

  const [selectedStaff, setSelectedStaff] = useState<string | null>('A');
  const [isErasing, setIsErasing] = useState(false);

  const [assignments, setAssignments] = useState<Record<SlotAssignmentKey, string | null>>({});

  const slots = useMemo(() => buildTimeSlots(), []);
  const slotWeights = useMemo(() => buildSlotWeightVector(slots, lunch, premium), [slots, lunch, premium]);

  const monthsInRange = useMemo(
    () => listMonthsInRange(rangeStart, rangeEnd),
    [rangeEnd, rangeStart],
  );

  const hoursRollup = useMemo(
    () => aggregateStaffHours(assignments, slotWeights),
    [assignments, slotWeights],
  );

  const onChangeRange = useCallback((next: { rangeStart: string; rangeEnd: string }) => {
    try {
      setRangeStart(next.rangeStart);
      setRangeEnd(next.rangeEnd);
    } catch (error) {
      console.error('[App] Failed to update range.', error);
    }
  }, []);

  const onAssign = useCallback((key: SlotAssignmentKey, nextValue: string | null) => {
    try {
      setAssignments((prev) => {
        const copy = { ...prev };
        if (!nextValue) {
          delete copy[key];
          return copy;
        }
        copy[key] = nextValue;
        return copy;
      });
    } catch (error) {
      console.error('[App] Failed to assign slot.', error);
    }
  }, []);

  return (
    <div className="appShell">
      <header className="appHeader">
        <div>
          <h1>진료 스케줄 · 근무시간 배정</h1>
          <p className="lede">주간 30분 격자에 인력을 배치하고, 점심/1.5배 규칙을 반영한 가중 근무시간을 집계합니다.</p>
        </div>
      </header>

      <main className="appMain">
        <DateRangeControls rangeStart={rangeStart} rangeEnd={rangeEnd} onChangeRange={onChangeRange} />
        <ScheduleSettingsPanel
          lunch={lunch}
          premium={premium}
          onChange={(next) => {
            try {
              setLunch(next.lunch);
              setPremium(next.premium);
            } catch (error) {
              console.error('[App] Failed to update settings.', error);
            }
          }}
        />
        <StaffSelectorToolbar
          selectedStaff={selectedStaff}
          isErasing={isErasing}
          onSelectStaff={(staff) => setSelectedStaff(staff)}
          onToggleEraser={(next) => {
            setIsErasing(next);
            if (next) setSelectedStaff(null);
          }}
        />

        <section className="panel">
          <div className="panelTitle">달력별 주간 시간표</div>
          {monthsInRange.length === 0 ? (
            <p className="errorText">기간이 올바르지 않습니다. 시작일이 종료일보다 늦지 않은지 확인하세요.</p>
          ) : (
            <div className="monthsColumn">
              {monthsInRange.map((ym) => (
                <MonthWeeksBoard
                  key={`${ym.year}-${ym.month}`}
                  ym={ym}
                  rangeStart={rangeStart}
                  rangeEnd={rangeEnd}
                  slots={slots}
                  slotWeights={slotWeights}
                  assignments={assignments}
                  selectedStaff={selectedStaff}
                  isErasing={isErasing}
                  onAssign={onAssign}
                />
              ))}
            </div>
          )}
        </section>

        <HoursSummaryTables weekly={hoursRollup.weekly} monthly={hoursRollup.monthly} />
      </main>

      <footer className="appFooter">
        <p>
          로컬 브라우저에서만 동작하며 데이터는 페이지 새로고침 시 초기화됩니다. 배포 후에도 서버 저장은 포함되어 있지
          않습니다.
        </p>
      </footer>
    </div>
  );
}
