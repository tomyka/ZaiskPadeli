import { describe, expect, it } from 'vitest'
import { isScrapeHours } from '../../server/utils/scrape-hours'

describe('isScrapeHours (08:00-22:00 Lithuanian time)', () => {
  it('follows Lithuanian time in winter (UTC+2)', () => {
    expect(isScrapeHours(new Date('2026-12-12T05:55:00Z'))).toBe(false) // 07:55
    expect(isScrapeHours(new Date('2026-12-12T06:00:00Z'))).toBe(true)  // 08:00
    expect(isScrapeHours(new Date('2026-12-12T20:00:00Z'))).toBe(true)  // 22:00
    expect(isScrapeHours(new Date('2026-12-12T20:05:00Z'))).toBe(false) // 22:05
    expect(isScrapeHours(new Date('2026-12-12T01:00:00Z'))).toBe(false) // 03:00
  })

  it('follows Lithuanian time in summer (UTC+3)', () => {
    expect(isScrapeHours(new Date('2026-07-01T04:55:00Z'))).toBe(false) // 07:55
    expect(isScrapeHours(new Date('2026-07-01T05:00:00Z'))).toBe(true)  // 08:00
    expect(isScrapeHours(new Date('2026-07-01T19:00:00Z'))).toBe(true)  // 22:00
    expect(isScrapeHours(new Date('2026-07-01T19:05:00Z'))).toBe(false) // 22:05
  })
})
