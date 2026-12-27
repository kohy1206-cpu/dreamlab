import { defineConfig } from '@apps-in-toss/web-framework/config';

// appName: 앱인토스 콘솔에 등록한 이름과 반드시 같아야 하고, 등록 뒤에는 바꿀 수 없다.
// 지니쌤이 콘솔에서 앱을 등록하면 그 이름으로 바꾼다. (지금은 임시 이름)
export default defineConfig({
  appName: 'instructor-hub',
  webView: {},
  permissions: [],
  webBundleDir: 'dist',
});
