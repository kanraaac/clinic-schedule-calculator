import type { TimeRangeConfig } from '../types/scheduleTypes';

type Props = {
  lunch: TimeRangeConfig;
  premium: TimeRangeConfig;
  onChange: (next: { lunch: TimeRangeConfig; premium: TimeRangeConfig }) => void;
};

/**
 * 점심시간(근무시간 제외)과 1.5배 가산 구간을 설정합니다.
 */
export function ScheduleSettingsPanel({ lunch, premium, onChange }: Props) {
  return (
    <section className="panel">
      <div className="panelTitle">근무시간 계산 설정</div>
      <div className="grid2">
        <div className="subPanel">
          <div className="subTitle">점심시간 (가중치 0)</div>
          <div className="row gap">
            <label className="field">
              <span>시작</span>
              <input
                type="time"
                value={lunch.start}
                onChange={(e) => onChange({ lunch: { ...lunch, start: e.target.value }, premium })}
              />
            </label>
            <label className="field">
              <span>종료</span>
              <input
                type="time"
                value={lunch.end}
                onChange={(e) => onChange({ lunch: { ...lunch, end: e.target.value }, premium })}
              />
            </label>
          </div>
          <p className="hint">슬롯 중심이 이 구간이면 근무시간에서 제외됩니다.</p>
        </div>

        <div className="subPanel">
          <div className="subTitle">1.5배 근무시간</div>
          <div className="row gap">
            <label className="field">
              <span>시작</span>
              <input
                type="time"
                value={premium.start}
                onChange={(e) => onChange({ lunch, premium: { ...premium, start: e.target.value } })}
              />
            </label>
            <label className="field">
              <span>종료</span>
              <input
                type="time"
                value={premium.end}
                onChange={(e) => onChange({ lunch, premium: { ...premium, end: e.target.value } })}
              />
            </label>
          </div>
          <p className="hint">점심에 걸리지 않는 슬롯만 1.5배로 계산됩니다.</p>
        </div>
      </div>
    </section>
  );
}
