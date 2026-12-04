# Leoar P. Cajes Jr. · Midnight Bloom

Professional portfolio built with React, TypeScript and Vite. Run `npm ci` and `npm run dev` to preview. Run `npm run lint`, `npm run typecheck` and `npm run build` to check the project and generate `dist/`.

## Update the portfolio

Edit `src/content.ts` to update the profile, social links, credentials, skills, journey and Sked media. Case study and section copy live in `src/main.tsx`. Put optimized, approved assets under `public/assets/` and register their relative paths in the content file.

The Sked gallery and trailer use authentic Android screenshots cropped to exclude device status and navigation bars. Raw captures, the internal inventory, and rendering material are kept outside the published site. Certificate previews come from their official public Coursera verification pages.

## Publish

The Pages workflow builds on pushes to `main` or manual dispatch. Its Pages source is GitHub Actions, and the account site uses the root Vite base path.
