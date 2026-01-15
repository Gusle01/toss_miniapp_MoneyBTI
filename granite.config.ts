import { defineConfig } from '@apps-in-toss/web-framework/config';
import { sentry } from '@granite-js/plugin-sentry';

export default defineConfig({
  // 중요: 아까 ait init 할 때 입력한 이름과 똑같아야 합니다.
  appName: 'money-bti53',

  brand: {
    displayName: '머니 성향 테스트',
    primaryColor: '#3182F6',
    // 에러 해결 포인트: null 대신 임시 이미지 URL을 넣습니다.
    icon: 'https://static.toss.im/icons/png/4x/icon-toss-logo.png',
  },
  
  web: {
    host: '192.168.0.11',
    port: 5173,
    commands: {
      dev: 'vite --host',
      build: 'tsc -b && vite build',
    },
    // outDir 설정이 충돌날 수 있으니 일단 기본값 사용을 위해 지웁니다.
  },
  
  plugins: [sentry({ useClient: false })],
  permissions: [],
});
