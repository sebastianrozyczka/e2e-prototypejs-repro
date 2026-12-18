import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

const app = {
  url: 'http://127.0.0.1:0',
  command: { executable: 'node', args: ['app/server.ts'], env: { PORT: '{port}' } },
};

export default {
  tests: 'tests/*.e2e.ts',
  targets: [
    { name: 'chromium', engine: web({ browser: 'chromium' }), app },
    { name: 'webkit', engine: web({ browser: 'webkit' }), app },
  ],
} satisfies E2EConfig;
