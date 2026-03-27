# 진료 스케줄 · 근무시간 배정

기간을 선택하면 월별로 세로에 주간 30분 격자(08:30~21:00)가 표시되고, A~Z 인력을 배치할 수 있습니다. 점심시간(가중치 0)과 1.5배 근무 구간을 설정하면 주·월 단위 가중 근무시간이 표로 집계됩니다.

## 로컬 실행

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## GitHub에 올리기 (`kanraaac`)

1. GitHub에서 **New repository**로 새 리포지토리를 만듭니다 (예: `clinic-schedule-calculator`).
2. 이 폴더에서 원격을 연결하고 푸시합니다.

```bash
git branch -M main
git remote add origin https://github.com/kanraaac/여기-리포이름.git
git add .
git commit -m "Initial clinic schedule app"
git push -u origin main
```

## Render 연동 (푸시 시 자동 배포)

### 방법 A: Blueprint (`render.yaml`)

1. [Render Dashboard](https://dashboard.render.com/) → **New** → **Blueprint**.
2. GitHub에서 이 리포지토리를 연결합니다. 루트의 `render.yaml`이 **Static Site** 빌드·배포를 생성합니다.
3. 기본적으로 **main** 브랜치에 푸시할 때마다 다시 빌드·배포됩니다.

### 방법 B: Static Site로 직접 생성

1. **New** → **Static Site** → 리포지토리 연결.
2. 빌드 명령: `npm install && npm run build`
3. 게시 디렉터리: `dist`
4. **Redirects/Rewrites**에서 필요 시 `/*` → `/index.html` **Rewrite**를 추가합니다 (향후 클라이언트 라우트를 쓸 때 대비).

## 참고

- 데이터는 브라우저 메모리에만 있으며, 새로고침 시 배정 내용이 사라집니다. 저장이 필요하면 이후 localStorage/백엔드 연동을 추가하면 됩니다.
