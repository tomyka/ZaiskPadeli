import { SITE_PAGES } from '../utils/site-pages'

/** Sitemap for search engines (#53): every page in SITE_PAGES on the canonical origin */
export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const urls = SITE_PAGES.map(path => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
