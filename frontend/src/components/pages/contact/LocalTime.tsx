'use client'

import { useSyncExternalStore } from 'react'

const TIME_ZONE = 'Asia/Kathmandu'
// Working hours: Sunday–Friday, 9:00–18:00 Nepal time.
const WORK_DAYS = new Set(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'])

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 15_000)
  return () => window.clearInterval(timer)
}
// Snapshot changes once a minute, so React only re-renders when the clock changes.
const getSnapshot = () => Math.floor(Date.now() / 60_000)
const getServerSnapshot = () => 0

export default function LocalTime() {
  const minute = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const now = minute ? new Date(minute * 60_000) : null

  let time = '--:--'
  let online = false
  if (now) {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
        .formatToParts(now).map((part) => [part.type, part.value]),
    )
    const hour = Number(parts.hour)
    online = WORK_DAYS.has(parts.weekday) && hour >= 9 && hour < 18
    time = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit' }).format(now)
  }

  return (
    <div className="ct-clock">
      <div>
        <small>Local time in Kathmandu</small>
        <strong suppressHydrationWarning>{time}</strong>
      </div>
      {now && (
        <span className={`ct-presence ${online ? 'is-online' : ''}`}>
          <span className="ct-presence-dot" aria-hidden="true" />
          {online ? 'Working hours: quick reply likely' : 'Outside working hours: I’ll reply next working day'}
        </span>
      )}
    </div>
  )
}
