import { defineConfig, loadEnv, type HtmlTagDescriptor } from 'vite'
import react from '@vitejs/plugin-react'
import { profile } from './src/data/profile.ts'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, '.', ['SITE_URL', 'VERCEL_'])
  const production = command === 'build' && mode === 'production' &&
    (!env.VERCEL_ENV || env.VERCEL_ENV === 'production')
  const host = env.VERCEL_PROJECT_PRODUCTION_URL
  const origin = env.SITE_URL || (host ? 'https://' + host : '')
  const site = origin ? new URL(origin) : null
  if (site && (site.protocol !== 'https:' || site.href !== site.origin + '/')) {
    throw new Error('SITE_URL must be an HTTPS origin without credentials, paths, queries or fragments.')
  }
  if (production && env.VERCEL_ENV && !site) {
    throw new Error('Configure SITE_URL or enable Vercel system environment variables.')
  }
  const indexable = production && !!site
  return {
    plugins: [react(), {
      name: 'portfolio-seo',
      transformIndexHtml() {
        const title = profile.fullName + ' | ' + profile.professionalTitle
        const tags: HtmlTagDescriptor[] = [
          { tag: 'title', children: title.replaceAll('&', '&amp;') },
          { tag: 'meta', attrs: { property: 'og:title', content: title } },
          { tag: 'meta', attrs: { property: 'og:site_name', content: profile.displayName } },
          { tag: 'meta', attrs: { name: 'robots', content: indexable ? 'index, follow' : 'noindex, nofollow' } }
        ]
        if (site) {
          const image = new URL('social.jpg', site).href
          const alt = profile.displayName + ' — ' + profile.professionalTitle + ' portfolio with a blue wireframe knot'
          tags.push(
            { tag: 'link', attrs: { rel: 'canonical', href: site.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: site.href } },
            { tag: 'meta', attrs: { property: 'og:image', content: image } },
            { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
            { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: alt } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
            { tag: 'meta', attrs: { name: 'twitter:image:alt', content: alt } }
          )
        }
        return tags
      },
      generateBundle() {
        let robots = 'User-agent: *\nAllow: /\n'
        if (indexable && site) {
          robots += 'Sitemap: ' + site.href + 'sitemap.xml\n'
          this.emitFile({
            type: 'asset', fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.href}</loc></url>
</urlset>\n`
          })
        }
        // Crawlers must be able to read the noindex tag on non-production builds.
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      }
    }]
  }
})
