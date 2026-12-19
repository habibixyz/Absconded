'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'vyrm-cookie-consent-v1'

function applyConsent(choice) {
  if (typeof window === 'undefined') return
  const granted = choice === 'accepted'

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied',
      analytics_storage: granted ? 'granted' : 'denied',
    })
  }

  // Respect user preference for Google AdSense non-personalized ads
  window.adsbygoogle = window.adsbygoogle || []
  window.adsbygoogle.requestNonPersonalizedAds = granted ? 0 : 1
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [currentChoice, setCurrentChoice] = useState(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'accepted' || saved === 'essential') {
        setCurrentChoice(saved)
        applyConsent(saved)
      } else {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }

    const handleReopen = () => setVisible(true)
    window.addEventListener('vyrm:open-cookie-settings', handleReopen)
    return () => window.removeEventListener('vyrm:open-cookie-settings', handleReopen)
  }, [])

  const saveChoice = (choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice)
    } catch {}
    setCurrentChoice(choice)
    applyConsent(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside
      aria-label="Cookie and privacy preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-[85] bg-[#0b0b0b]/95 backdrop-blur-md border border-white/15 rounded-xl p-5 shadow-[0_16px_48px_rgba(0,0,0,0.85)] text-text"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-white">
          Cookies &amp; Privacy
        </span>
        {currentChoice && (
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="text-secondary hover:text-white text-xs px-1"
            aria-label="Close cookie preferences"
          >
            ✕
          </button>
        )}
      </div>

      <p className="text-xs text-secondary leading-relaxed mb-4">
        Absconded uses local storage for your reading progress and themes, plus Google AdSense
        and Vercel Analytics cookies to keep this library free. Read our{' '}
        <Link href="/privacy" className="text-white underline underline-offset-2 hover:text-amber-300">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link href="/terms" className="text-white underline underline-offset-2 hover:text-amber-300">
          Terms
        </Link>
        .
      </p>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => saveChoice('accepted')}
          className="flex-1 min-w-[120px] py-2.5 px-4 bg-white text-black hover:bg-white/90 rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => saveChoice('essential')}
          className="flex-1 min-w-[120px] py-2.5 px-4 border border-white/15 hover:border-white/40 text-secondary hover:text-white rounded-lg text-[10px] font-mono uppercase tracking-[0.2em] transition-colors cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  )
}
