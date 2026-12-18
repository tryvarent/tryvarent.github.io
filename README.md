# Varent — Evidence Before Intelligence

Website v0.1.0. An adaptation of the MIT-licensed Cobalt Toile Landing source supplied by Varent. Original engraved artwork and motion are preserved, with Varent's branding, product copy and a live Veritas Console. No newsletter submission, made-up customer names, placeholder email or fake transaction records.

## Develop
Node.js 22.18+ or 24 is required.
```sh
npm ci
npm test
npm run dev
```

## Build
```sh
npm run build
npm run preview
```

The output is `dist/index.html`, a self-contained production page with the built JavaScript, CSS, and logo embedded. The root `index.html` is the same generated public entry; edit the original React/TypeScript source and `app.html` rather than editing it directly. Rebuild before publishing changes. Serve via HTTPS or localhost (the report digest requires Web Crypto). The site is static; it needs no wallet, API key or backend service. Node is used only to build and test it.

## Veritas console
The browser's read-only TypeScript adapter implements the v0.9.1 native evidence contract for **Robinhood Chain**. It calls the official Robinhood RPC and PublicNode directly using HTTPS and their CORS support. It does not run Hermes or the Python MCP server in the browser. It validates chain ID, receipts, block membership and addresses, compares observations, and hashes a canonical JSON report. Exact transfer amounts remain decimal wei strings; the console does not use a model to generate factual fields.

A transaction hash is sent only on Verify. The sample button fills a real historical transaction hash, not a simulated result. A provider error is shown as unavailable; no fabricated fallback data is used. Provider agreement is not cryptographic proof; no finality or bridge delivery check is performed. RPC availability, rate limits and browser CORS can change.

For the native Hermes integration and MCP server: https://github.com/tryvarent/veritas

## Deployment
In the website repository (recommended: `tryvarent/tryvarent.github.io`):
1. Push the source, including `.github/workflows/pages.yml`.
2. Go to Settings → Pages. Select GitHub Actions under Build and deployment → Source.
3. Run the included workflow if it did not automatically run. It installs dependencies, runs fixtures, builds and deploys the static distribution.
4. Set custom domain `tryvarent.tech` in Pages, and configure your domain registrar's DNS using GitHub's current instructions. Enable HTTPS after the certificate is ready.

https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

No GitHub Pages configuration, DNS update or public deployment is assumed by this package.

## Attribution
Cobalt Toile Landing by Kedhareswer Naidu, MIT (license information supplied in the source README). Original component animations, inline SVG drawings and styling are retained. See THIRD_PARTY_NOTICES.md. Varent logo supplied by the user.
