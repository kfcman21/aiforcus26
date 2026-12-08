import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite(바이트) 빌드 도구 설정 파일입니다.
// React 코드를 브라우저가 이해할 수 있는 형태로 빠르게 변환해 줍니다.
export default defineConfig({
  plugins: [react()],
});
