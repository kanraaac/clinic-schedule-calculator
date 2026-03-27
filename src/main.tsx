import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import './index.css';

/**
 * React 루트를 DOM에 붙이며, 개발 시엔 StrictMode로 잠재 문제를 감지합니다.
 */
function bootstrap(): void {
  try {
    const container = document.getElementById('root');
    if (!container) {
      console.error('[bootstrap] #root 컨테이너를 찾을 수 없습니다.');
      return;
    }
    const root = createRoot(container);
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } catch (error) {
    console.error('[bootstrap] 앱 시작 실패.', error);
  }
}

bootstrap();
