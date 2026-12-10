import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { SITE_PAGES } from '../../server/utils/site-pages'

describe('sitemap pages', () => {
  it('lists every page in app/pages', () => {
    const pages = readdirSync(new URL('../../app/pages', import.meta.url))
      .filter(f => f.endsWith('.vue'))
      .map(f => f === 'index.vue' ? '/' : `/${f.slice(0, -4)}`)
    expect([...SITE_PAGES].sort()).toEqual(pages.sort())
  })
})
