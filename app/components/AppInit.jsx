'use client'

import { useEffect } from 'react'
import { App } from '@capacitor/app'
import { StatusBar, Style } from '@capacitor/status-bar'
import { SplashScreen } from '@capacitor/splash-screen'
import { Capacitor } from '@capacitor/core'

export default function AppInit() {
  useEffect(() => {
    // Focus window immediately on load so scrolling works without needing an initial click
    if (typeof window !== 'undefined') {
      const activateScroll = () => {
        try {
          window.focus()
          if (document.body && document.activeElement !== document.body) {
            document.body.focus({ preventScroll: true })
          }
        } catch (e) {}
      }

      activateScroll()
      window.addEventListener('mouseenter', activateScroll, { passive: true })
      window.addEventListener('mousemove', activateScroll, { passive: true, once: true })
      window.addEventListener('pointermove', activateScroll, { passive: true, once: true })
      window.addEventListener('wheel', activateScroll, { passive: true, once: true })

      // Clean up any broken Gutenberg saves (1 section = failed parse)
      try {
        const saved = localStorage.getItem("absconded-custom-books")
        if (saved) {
          const list = JSON.parse(saved)
          const cleaned = list.filter(b => {
            // Keep non-Gutenberg books always; remove Gutenberg books with broken 1-section parses
            if (!b.id || !b.id.startsWith("gutenberg-")) return true
            return b.sections && b.sections.length > 1
          })
          if (cleaned.length !== list.length) {
            localStorage.setItem("absconded-custom-books", JSON.stringify(cleaned))
            console.log(`[AppInit] Cleared ${list.length - cleaned.length} broken Gutenberg book cache(s)`)
          }
        }
      } catch (e) {}

      // Register offline Service Worker for caching manuscripts and static assets
      if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
        navigator.serviceWorker
          .register('/sw.js')
          .then((reg) => {
            console.log('[SW] Absconded offline service worker active:', reg.scope)
          })
          .catch((err) => {
            console.warn('[SW] Service worker registration failed:', err)
          })
      }
    }

    if (!Capacitor.isNativePlatform()) return

    // Hide splash screen & configure mobile status bar
    const init = async () => {
      try {
        await SplashScreen.hide()
        await StatusBar.setStyle({ style: Style.Dark })
        if (Capacitor.getPlatform() === 'android') {
          await StatusBar.setBackgroundColor({ color: '#050505' })
        }
      } catch (e) {
        console.warn('Capacitor native initialization notice:', e)
      }
    }

    init()

    // Smart hierarchical Android hardware back button handler
    const backHandlerPromise = App.addListener('backButton', ({ canGoBack }) => {
      // 1. If any drawer, modal or search overlay is open, close it first
      const closeTarget = document.querySelector('[data-back-close="true"]') ||
                          document.querySelector('button[aria-label="Close"]') ||
                          document.querySelector('[data-drawer-open="true"] [data-drawer-close]')
      if (closeTarget) {
        closeTarget.click()
        return
      }

      // 2. Otherwise navigate back or exit cleanly
      if (canGoBack) {
        window.history.back()
      } else {
        App.exitApp()
      }
    })

    return () => {
      backHandlerPromise.then(h => h.remove()).catch(() => {})
    }
  }, [])

  return null
}

