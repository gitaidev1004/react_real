import * as Sentry from '@sentry/react'

// Initialize Sentry if DSN provided via env
const dsn = import.meta.env.VITE_SENTRY_DSN || ''
if (dsn) {
  Sentry.init({ dsn })
  console.log('Sentry initialized')
} else {
  // no-op in demo
  // console.log('No Sentry DSN configured (VITE_SENTRY_DSN)')
}
