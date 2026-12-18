import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

const pages = ['/', '/inline.html'];

for (const page of pages) {
  test(`screen.tree() lists the button on ${page}`, async ({ screen }) => {
    await screen.navigate(page);
    // Fails: node became stale (/), nodes.map is not a function (/inline.html)
    expect(JSON.stringify(await screen.tree())).toContain('Go');
  });

  test(`getByRole taps the button on ${page}`, async ({ screen }) => {
    await screen.navigate(page);
    await screen.getByRole('button', 'Go').tap();
  });

  test(`frameLocator taps the button in the iframe on ${page}`, async ({ screen }) => {
    await screen.navigate(page);
    // Fails: node became stale (/), matched.map is not a function (/inline.html)
    await screen.frameLocator('iframe').getByRole('button', 'Help').tap();
  });
}
