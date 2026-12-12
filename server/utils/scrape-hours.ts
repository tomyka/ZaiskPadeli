import { nowLTMinutes } from './time'

/**
 * When the cf-proxy Worker's cron pre-warms the availability cache: 08:00-22:00 Lithuanian time
 * (both ends included). At night it skips the scrape to save Vercel function time: a visitor
 * still gets fresh data, because the store scrapes on demand when its copy is over 5 min old.
 */
export const SCRAPE_FROM_MIN = 8 * 60
export const SCRAPE_TO_MIN = 22 * 60

export function isScrapeHours(now: Date = new Date()): boolean {
  const m = nowLTMinutes(now)
  return m >= SCRAPE_FROM_MIN && m <= SCRAPE_TO_MIN
}
