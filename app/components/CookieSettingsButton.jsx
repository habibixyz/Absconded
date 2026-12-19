'use client'

export default function CookieSettingsButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('vyrm:open-cookie-settings'))}
      className={className}
    >
      Cookie Settings
    </button>
  )
}
