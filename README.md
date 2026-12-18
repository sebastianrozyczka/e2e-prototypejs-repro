# e2e array toJSON repro

Reproduces how [e2e](https://github.com/e2e-inc/e2e)'s Chromium engine fails to read a page whose `Array.prototype` has a `toJSON`, as Prototype.js 1.6 adds. No API key is needed.

```bash
npm install
npm test
```

`app/index.html` loads Prototype.js 1.6.1. `app/inline.html` sets a one-line `Array.prototype.toJSON` instead. Both pages have a `Go` button and an iframe with a `Help` button. `tests/array-tojson.e2e.ts` runs three calls on each page:

| Test | `/` (Prototype.js 1.6.1) | `/inline.html` (one-line `toJSON`) |
| --- | --- | --- |
| `screen.tree()` | `LOCATOR_NOT_FOUND: node became stale` | `ENGINE_FAILURE: observe failed: nodes.map is not a function` |
| `getByRole` | passes | passes |
| `frameLocator` | `LOCATOR_NOT_FOUND: node became stale: frameLocator("iframe") >> getByRole("button", name: "Help")`, after a 30 s retry | `ENGINE_FAILURE: locate failed: matched.map is not a function` |

Expected: all six pass. On e2e 0.26.1, where Chromium runs on Playwright, `screen.tree()` and `getByRole` pass on both pages.

| Package | Version |
| --- | --- |
| e2e | 0.27.0-nightly-20261218142821 |
| @e2e-dev/web | 0.18.0-nightly-20261218142821 |
| Chromium | 160.0.8195.19 |
| Node | 26 |

Issue: TBD
