const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Turns ISO-style dates ("2024-05" or "2024-05-01") into "May 2024"; leaves free text such as "Spring 2024" alone. */
export function formatDate(value?: string) {
  if (!value) return ''
  const match = /^(\d{4})-(\d{2})(?:-\d{2})?/.exec(value.trim())
  if (!match) return value
  const month = MONTHS[Number(match[2]) - 1]
  return month ? `${month} ${match[1]}` : value
}

/** Returns the URL only if it is a real web link, so bad CMS input never renders as a broken relative link. */
export function safeUrl(value?: string) {
  return value && /^https?:\/\//i.test(value.trim()) ? value.trim() : undefined
}

/** A sortable number for "2024-05" / "2024" style dates (0 when there is no usable date). */
export function dateRank(value?: string) {
  const date = parseDate(value)
  return date ? date.year * 12 + date.month : 0
}

/** Reads "2024-05", "2024-05-01" or a plain year ("2024", taken as January). */
function parseDate(value?: string) {
  const match = value ? /^(\d{4})(?:-(\d{2}))?(?!\d)/.exec(value.trim()) : null
  return match ? { year: Number(match[1]), month: match[2] ? Number(match[2]) : 1 } : null
}

/** "3 yrs 4 mos" between two YYYY-MM(-DD) dates; a missing end means "until now". */
export function durationBetween(start?: string, end?: string) {
  const from = parseDate(start)
  if (!from) return ''
  const now = new Date()
  const to = parseDate(end) ?? { year: now.getFullYear(), month: now.getMonth() + 1 }
  const months = Math.max(1, (to.year - from.year) * 12 + (to.month - from.month))
  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years && `${years} yr${years > 1 ? 's' : ''}`, rest && `${rest} mo${rest > 1 ? 's' : ''}`].filter(Boolean).join(' ')
}

/** Whole months between two dates (missing end = now); 0 if the start can't be read. */
export function monthsBetween(start?: string, end?: string) {
  const from = parseDate(start)
  if (!from) return 0
  const now = new Date()
  const to = parseDate(end) ?? { year: now.getFullYear(), month: now.getMonth() + 1 }
  return Math.max(0, (to.year - from.year) * 12 + (to.month - from.month))
}

/** True when there is no end date or the end date is still in the future. */
export function isOngoing(end?: string) {
  const to = parseDate(end)
  if (!to) return true
  const now = new Date()
  return to.year * 12 + to.month > now.getFullYear() * 12 + now.getMonth() + 1
}
