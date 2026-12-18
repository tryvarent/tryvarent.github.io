# Website verification — 2026-12-18

- TypeScript production build: passed.
- Node fixture tests: 10/10 passed, including byte-equivalent historical report and matching Python engine digest.
- Direct Node live RPC adapter: both providers agreed on the historical Robinhood transaction (2/2 observed receipts); see live-adapter.json.
- Chromium desktop rendering (1440 × 900), mobile rendering (390 × 844), section navigation, tabs and accordion: passed. No horizontal mobile overflow or page errors.
- Chromium UI with intercepted historical fixture RPC responses: successful 2/2 receipts and provider-agreement report.
- Chromium live RPC attempt from this test environment: both fetches failed before an HTTP response; the UI correctly displayed insufficient evidence. See browser-live-attempt.json. Browser live access on the deployed HTTPS origin remains to be verified; there is no fallback to synthetic data.
- GitHub Actions workflow included; website not yet published.
