import type { MonthlyHoursRow, WeeklyHoursRow } from '../utils/aggregateStaffHours';

type Props = {
  weekly: WeeklyHoursRow[];
  monthly: MonthlyHoursRow[];
};

function collectStaffKeys(weekly: WeeklyHoursRow[], monthly: MonthlyHoursRow[]): string[] {
  const set = new Set<string>();
  for (const row of weekly) {
    for (const key of row.hoursByStaff.keys()) set.add(key);
  }
  for (const row of monthly) {
    for (const key of row.totalByStaff.keys()) set.add(key);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

function formatHours(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return String(rounded);
}

/**
 * 주별/월별 가중 근무시간 및 월 평균(주당)을 표로 보여줍니다.
 */
export function HoursSummaryTables({ weekly, monthly }: Props) {
  const staffKeys = collectStaffKeys(weekly, monthly);

  return (
    <section className="panel">
      <div className="panelTitle">인력별 근무시간 요약 (가중 시간)</div>

      <div className="subPanel">
        <div className="subTitle">주별 총 근무시간</div>
        <div className="tableScroll">
          <table className="dataTable">
            <thead>
              <tr>
                <th>인원</th>
                {weekly.map((w) => (
                  <th key={w.weekKey}>{w.weekLabel}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffKeys.map((staff) => (
                <tr key={`w-${staff}`}>
                  <td className="staffCell">{staff}</td>
                  {weekly.map((w) => (
                    <td key={`${staff}-${w.weekKey}`}>{formatHours(w.hoursByStaff.get(staff) ?? 0)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint">주 라벨은 해당 주의 월요일 날짜(YYYY-MM-DD) 기준입니다.</p>
      </div>

      <div className="subPanel">
        <div className="subTitle">월별 총 근무시간</div>
        <div className="tableScroll">
          <table className="dataTable">
            <thead>
              <tr>
                <th>인원</th>
                {monthly.map((m) => (
                  <th key={`${m.monthKey}-total`}>{m.monthLabel}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffKeys.map((staff) => (
                <tr key={`m-total-${staff}`}>
                  <td className="staffCell">{staff}</td>
                  {monthly.map((m) => (
                    <td key={`${staff}-${m.monthKey}-total`}>{formatHours(m.totalByStaff.get(staff) ?? 0)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="subPanel">
        <div className="subTitle">월별 주당 평균 근무시간</div>
        <div className="tableScroll">
          <table className="dataTable">
            <thead>
              <tr>
                <th>인원</th>
                {monthly.map((m) => (
                  <th key={`${m.monthKey}-avg`}>{m.monthLabel}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffKeys.map((staff) => (
                <tr key={`m-avg-${staff}`}>
                  <td className="staffCell">{staff}</td>
                  {monthly.map((m) => {
                    const total = m.totalByStaff.get(staff) ?? 0;
                    const weekCount = Math.max(1, m.weekKeys.length);
                    const avg = total / weekCount;
                    return <td key={`${staff}-${m.monthKey}-avg`}>{formatHours(avg)}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint">월 평균은 (월 총합) ÷ (그 달에 배정이 발생한 주 수)로 계산됩니다.</p>
      </div>
    </section>
  );
}
