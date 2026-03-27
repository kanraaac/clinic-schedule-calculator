type Props = {
  rangeStart: string;
  rangeEnd: string;
  onChangeRange: (next: { rangeStart: string; rangeEnd: string }) => void;
};

/**
 * 스케줄에 포함할 기간(시작/종료일)을 선택하는 컨트롤입니다.
 */
export function DateRangeControls({ rangeStart, rangeEnd, onChangeRange }: Props) {
  return (
    <section className="panel">
      <div className="panelTitle">기간 선택</div>
      <div className="row gap">
        <label className="field">
          <span>시작일</span>
          <input
            type="date"
            value={rangeStart}
            onChange={(event) => onChangeRange({ rangeStart: event.target.value, rangeEnd })}
          />
        </label>
        <label className="field">
          <span>종료일</span>
          <input
            type="date"
            value={rangeEnd}
            onChange={(event) => onChangeRange({ rangeStart, rangeEnd: event.target.value })}
          />
        </label>
      </div>
      <p className="hint">선택한 기간이 포함된 달력이 아래로 세로로 나열됩니다. 각 달은 1일~말일 중 기간에 해당하는 날만 표시됩니다.</p>
    </section>
  );
}
