# Portfolio deployment

No deployment or domain change has been made. Obtain approval before publishing, including previews.

## Local release checklist

- [ ] Use Node.js 24 and npm. Run `npm ci` from the project root with development dependencies installed.
- [ ] Run `npm run build` for TypeScript, Vite and static React HTML generation. Serve only `dist/`. Running Vite alone skips the final HTML step.
- [ ] Run `npm run qa` with Chrome installed. This rebuilds the site and checks six viewport sizes. Run `node tests/mobile.mjs` for local 4× CPU slowdown diagnostics. Network speed is local. Optionally set `QA_BROWSER=msedge` for installed Edge. Leave `QA_SHOTS` unset for deployment and rebuild after any screenshot run.
- [ ] Run `npm run preview` and check the printed local URL, mobile menu, keyboard navigation, project filters and email draft. No backend sends mail.
- [ ] Review src/data/profile.ts and unconfirmed dates. Verify the portrait at /profile.jpeg. After adding public/resume/Hemanth_Sai_Resume.pdf, set resumePath to /resume/Hemanth_Sai_Resume.pdf. Set github only when supplied. Keep client identities and private screenshots out of the project.
- [ ] Review staged files and scan Git history before pushing. This working folder had no .git directory at QA time. Keep .env files, credentials, node_modules, .vercel and dist out of Git. The listed public contact address is intentionally visible.

## Vercel after approval

1. Connect this existing folder to the intended Git repository, if needed. Commit the reviewed code, public assets, scripts, tests, lockfile and configuration. Do not create another Vite project.
2. In Vercel, import that repository as a new project or use its existing connected project. Select the folder containing package.json as the root. Importing and pushing to a connected branch can trigger deployments.
3. Confirm Vite, Node.js 24, npm, build command `npm run build`, output `dist`. Keep development dependencies available in the build. No server runtime is needed. vercel.json sets immutable caching only for fingerprinted assets.
4. Check the environment settings below. After approval, deploy and check build logs and the published hostname. Use the previous successful Vercel deployment for rollback if necessary.

The site has one public path, /, with fragment links such as /#projects. No SPA rewrite is needed. Revisit routing if real subpaths are introduced. See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite).

## Environment and canonical URL

| Name | Usage |
| --- | --- |
| SITE_URL | Optional public HTTPS origin, e.g. `https://www.example.com` with your real hostname substituted. Set for Production after the domain works. No path, query, credentials or fragment. |
| VERCEL_PROJECT_PRODUCTION_URL | Automatic production hostname fallback when SITE_URL is blank. Keep Vercel system variables enabled. |
| VERCEL_ENV | Vercel deployment context. Preview and development remain noindex. |

No private environment variables or API credentials are required. Never put secrets in public assets, client code or VITE_ variables. See [Vercel system variables](https://vercel.com/docs/environment-variables/system-environment-variables).

Without a domain, local builds intentionally use noindex and omit domain-dependent tags and sitemap. For a local production check, set SITE_URL in .env.local and rebuild. The canonical, og:url, social image and sitemap use the same origin. A Vercel production build without either origin fails. Preview builds allow crawlers to read noindex and omit sitemap.xml. Noindex is not access control.

## Custom domain

1. Add the preferred hostname and any alternate apex or www hostname in the project's domain settings.
2. At the DNS provider, apply the exact verification and routing records Vercel displays for this project. Typically the apex uses an A record and www uses CNAME. Preserve unrelated records, especially email MX and TXT records.
3. Wait for DNS verification and working HTTPS. Redirect alternate hosts to the preferred one. Set SITE_URL to that preferred HTTPS origin and rebuild. Follow [Vercel domain setup](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

## Final SEO and performance checks

- [ ] Verify the production HTML source contains one H1, section headings, readable content, title, description, index/follow, canonical and absolute Open Graph URL and image.
- [ ] Check /robots.txt, /sitemap.xml, /brand.svg and /social.jpg return the correct file types. The sitemap lists only the root URL. Submit it to Google Search Console and inspect the live URL.
- [ ] Check the 1200 × 630 sharing image in LinkedIn Post Inspector. Refresh public/social.jpg if hero text or artwork changes.
- [ ] Check the root and /#projects on mobile. Inspect console, font loads, image dimensions and Core Web Vitals on the live domain. Local results are not field measurements.
- [ ] Project screenshots require public approval and descriptive alt text. Decorative art stays hidden from assistive technology. To regenerate the bundled hero WebPs after editing the procedural design, run `node scripts/render-knot.mjs` locally with Chrome, then rebuild.

