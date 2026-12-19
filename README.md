# e2e Prototype.js repro

Reproduces how [e2e](https://github.com/e2e-inc/e2e)'s Chromium engine gives wrong results, wrong error codes or crashes on pages that load [Prototype.js](https://github.com/prototypejs/prototype), because its in-page code uses four built-ins that Prototype.js changes. No API key is needed.

Issue: https://github.com/e2e-inc/e2e/issues/3475

```bash
npm install
npm test
```

The first run downloads Chromium and WebKit. `app/server.ts` serves the same page in seven forms: five change one built-in the way Prototype.js does, and two load the unmodified Prototype.js 1.6.1 or 1.7.3. `tests/prototype.e2e.ts` runs on a `chromium` and a `webkit` target:

| Page | What the page does | `chromium` | `webkit` |
| --- | --- | --- | --- |
| `/entries-deleted` | `delete Array.prototype.entries` (1.7.3) | `INVALID_LOCATOR`: `parts.entries is not a function` | passes |
| `/entries-values` | `Array.prototype.entries` returns values (1.6.1) | `tap('#p')` taps `<p>Delete account</p>` | passes |
| `/starts-with` | `startsWith` ignores its position (1.6.1) | `INVALID_LOCATOR`: `Invalid selector "ul >> li"` | passes |
| `/array-from` | `Array.from` ignores its map function (1.6.1, 1.7.3) | `getByLabel(/Email/)` counts 0 | passes |
| `/array-to-json` | `Array.prototype.toJSON` (1.6.1) | `screen.tree()` and `frameLocator`: `ENGINE_FAILURE` | passes |
| `/prototype-1.6.1` | loads Prototype.js 1.6.1 | `tap('#p')` taps `<p>Delete account</p>` | passes |
| `/prototype-1.7.3` | loads Prototype.js 1.7.3 | `INVALID_LOCATOR`: `parts.entries is not a function` | passes |

Expected: all 16 tests pass. Actual:

```
 FAIL  |chromium| tests/prototype.e2e.ts > counts both list items when the page deletes Array.prototype.entries
INVALID_LOCATOR: "ul > li" is not a selector the page can read: parts.entries is not a function or its return value is not iterable
 FAIL  |chromium| tests/prototype.e2e.ts > taps the element #p names when Array.prototype.entries returns plain values
ASSERTION_FAILED: expect.toHaveText failed
locator: getByRole("status")
expected: text "Save"
observed: text "Delete account" (match count 1)
 FAIL  |chromium| tests/prototype.e2e.ts > counts list items through a >> chain when String.prototype.startsWith ignores its position
INVALID_LOCATOR: "ul >> li" is not a selector the page can read: Invalid selector "ul >> li"
 FAIL  |chromium| tests/prototype.e2e.ts > finds the field by its aria-labelledby label when Array.from ignores its map function
ASSERTION_FAILED: expect.toHaveCount failed
locator: getByLabel(/Email/)
expected: count 1
observed: count 0 (match count 0)
 FAIL  |chromium| tests/prototype.e2e.ts > lists the page in screen.tree() when Array.prototype has toJSON
ENGINE_FAILURE: observe failed: nodes.map is not a function
 FAIL  |chromium| tests/prototype.e2e.ts > taps the button in the iframe when Array.prototype has toJSON
ENGINE_FAILURE: locate failed: matched.map is not a function
 FAIL  |chromium| tests/prototype.e2e.ts > taps the element #p names on a Prototype.js 1.6.1 page
ASSERTION_FAILED: expect.toHaveText failed
locator: getByRole("status")
expected: text "Save"
observed: text "Delete account" (match count 1)
 FAIL  |chromium| tests/prototype.e2e.ts > counts both list items on a Prototype.js 1.7.3 page
INVALID_LOCATOR: "ul > li" is not a selector the page can read: parts.entries is not a function or its return value is not iterable

      Tests  8 failed | 8 passed (16)
```

All 8 `webkit` tests pass. On e2e 0.26.1 / @e2e-dev/web 0.17.2, where Chromium runs on Playwright, the same pages work.

| Package | Version |
| --- | --- |
| e2e | 0.27.0-nightly-20261219031729 |
| @e2e-dev/web | 0.18.0-nightly-20261219031729 |
| Node | 26 |
