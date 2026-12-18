import { test } from '@e2e-dev/web';
import { expect } from 'e2e';

test('counts both list items when the page deletes Array.prototype.entries', async ({ screen }) => {
  await screen.navigate('/entries-deleted');
  // chromium: INVALID_LOCATOR: "ul > li" is not a selector the page can read: parts.entries is not a function
  await expect(screen.locator('ul > li')).toHaveCount(2);
});

test('taps the element #p names when Array.prototype.entries returns plain values', async ({ screen }) => {
  await screen.navigate('/entries-values');
  await screen.locator('#p').tap();
  // chromium: taps <p>Delete account</p> instead
  await expect(screen.getByRole('status')).toHaveText('Save');
});

test('counts list items through a >> chain when String.prototype.startsWith ignores its position', async ({ screen }) => {
  await screen.navigate('/starts-with');
  // chromium: INVALID_LOCATOR: Invalid selector "ul >> li"
  await expect(screen.locator('ul >> li')).toHaveCount(2);
});

test('finds the field by its aria-labelledby label when Array.from ignores its map function', async ({ screen }) => {
  await screen.navigate('/array-from');
  // chromium: observed count 0
  await expect(screen.getByLabel(/Email/)).toHaveCount(1);
});

test('lists the page in screen.tree() when Array.prototype has toJSON', async ({ screen }) => {
  await screen.navigate('/array-to-json');
  // chromium: ENGINE_FAILURE: observe failed: nodes.map is not a function
  expect(JSON.stringify(await screen.tree())).toContain('Save');
});

test('taps the button in the iframe when Array.prototype has toJSON', async ({ screen }) => {
  await screen.navigate('/array-to-json');
  // chromium: ENGINE_FAILURE: locate failed: matched.map is not a function
  await screen.frameLocator('iframe').getByRole('button', 'Help').tap();
});

test('taps the element #p names on a Prototype.js 1.6.1 page', async ({ screen }) => {
  await screen.navigate('/prototype-1.6.1');
  await screen.locator('#p').tap();
  // chromium: taps <p>Delete account</p> instead
  await expect(screen.getByRole('status')).toHaveText('Save');
});

test('counts both list items on a Prototype.js 1.7.3 page', async ({ screen }) => {
  await screen.navigate('/prototype-1.7.3');
  // chromium: INVALID_LOCATOR: "ul > li" is not a selector the page can read: parts.entries is not a function
  await expect(screen.locator('ul > li')).toHaveCount(2);
});
