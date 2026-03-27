const STAFF_LETTERS = Array.from({ length: 26 }, (_, index) => String.fromCharCode(65 + index));

type Props = {
  selectedStaff: string | null;
  isErasing: boolean;
  onSelectStaff: (staff: string | null) => void;
  onToggleEraser: (next: boolean) => void;
};

/**
 * A~Z 인원 선택 및 지우기 모드를 제공하는 툴바입니다.
 */
export function StaffSelectorToolbar({ selectedStaff, isErasing, onSelectStaff, onToggleEraser }: Props) {
  return (
    <section className="panel">
      <div className="panelTitle">인원 배치 (A~Z)</div>
      <div className="row wrap gap">
        <button
          type="button"
          className={isErasing ? 'btn primary' : 'btn'}
          onClick={() => onToggleEraser(!isErasing)}
        >
          지우기
        </button>
        {STAFF_LETTERS.map((letter) => {
          const isActive = !isErasing && selectedStaff === letter;
          return (
            <button
              key={letter}
              type="button"
              className={isActive ? 'btn primary' : 'btn'}
              onClick={() => {
                onToggleEraser(false);
                onSelectStaff(selectedStaff === letter ? null : letter);
              }}
            >
              {letter}
            </button>
          );
        })}
      </div>
      <p className="hint">
        {isErasing
          ? '지우기 모드: 칸을 클릭하면 배정이 삭제됩니다.'
          : selectedStaff
            ? `선택됨: ${selectedStaff} — 칸을 클릭하면 배정/변경됩니다.`
            : '먼저 글자를 선택하세요.'}
      </p>
    </section>
  );
}
