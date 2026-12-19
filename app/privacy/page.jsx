import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy & Cookie Disclosures | VYRM',
  description:
    'Privacy policy, cookie disclosures, Google AdSense notice, and user rights for Absconded and VYRM Scriptorium.',
  alternates: {
    canonical: 'https://vyrm.space/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#d4d4d4] px-6 py-16 max-w-3xl mx-auto font-sans leading-relaxed">
      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center text-xs tracking-widest text-[#a3a3a3] hover:text-white uppercase transition-colors mb-6"
        >
          ← Back to Scriptorium
        </Link>
        <h1 className="text-3xl font-serif font-bold text-white tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#737373] tracking-widest uppercase">
          Last updated: December 2026
        </p>
      </div>

      <div className="space-y-8 text-sm text-[#a3a3a3]">
        <section>
          <h2 className="text-base font-semibold text-white mb-2">1. Overview</h2>
          <p>
            Welcome to <strong>Absconded / VYRM</strong> (accessible at{' '}
            <code className="text-white">vyrm.space</code>), published by Tanvir Khan. We respect
            your privacy and are committed to transparency about how data and cookies are used on
            this website.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">
            2. Local Storage &amp; Universal Reader Privacy
          </h2>
          <p className="mb-3">
            Our Universal Reader is built with a local-first architecture. Any EPUB, TXT, or
            Markdown files you open are parsed entirely in your browser and are never uploaded to
            or stored on our servers.
          </p>
          <p>
            We use browser <code className="text-white">localStorage</code> strictly to remember
            your reading preferences and state on your own device (such as theme selection,
            reading progress, bookmarks, margin highlights, and your cookie consent choice).
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">
            3. Google AdSense &amp; Third-Party Advertising Cookies
          </h2>
          <p className="mb-3">
            We use <strong>Google AdSense</strong> (publisher ID{' '}
            <code className="text-white">ca-pub-3888734512067703</code>) to display ads that keep
            our original manuscripts and the Universal Reader free.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on a
              user&apos;s prior visits to this website or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads
              based on your visit to <code className="text-white">vyrm.space</code> and/or other
              sites on the Internet.
            </li>
            <li>
              Learn more about{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:underline"
              >
                how Google uses information from sites or apps that use its services
              </a>
              .
            </li>
            <li>
              You can opt out of personalized advertising at{' '}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:underline"
              >
                Google Ads Settings
              </a>{' '}
              or{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:underline"
              >
                AboutAds.info
              </a>
              , or choose <strong>Essential Only</strong> in our cookie preferences banner.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">4. Analytics &amp; Log Data</h2>
          <p>
            We use privacy-conscious aggregate analytics (Vercel Analytics) to understand page
            performance and readership trends without selling personal data. Standard server logs
            (such as IP address, browser type, and requested path) may be processed temporarily by
            our hosting provider (Vercel) for security and reliability.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">
            5. Your Rights (GDPR / EEA / UK &amp; CCPA)
          </h2>
          <p>
            Depending on your region, you have the right to withdraw cookie consent at any time,
            request non-personalized ads via the Cookie Settings control in the site footer, and
            clear locally stored reader data from your browser settings. We do not sell personal
            information.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">6. Children&apos;s Privacy</h2>
          <p>
            This website is not directed to children under the age of 13, and we do not knowingly
            collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">7. Contact</h2>
          <p>
            Questions about this Privacy Policy or our{' '}
            <Link href="/terms" className="text-amber-500 hover:underline">
              Terms of Service
            </Link>{' '}
            can be directed to Tanvir Khan via X/Twitter at{' '}
            <a
              href="https://x.com/ritmir11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:underline"
            >
              @ritmir11
            </a>{' '}
            or on{' '}
            <a
              href="https://github.com/habibixyz/Absconded"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:underline"
            >
              GitHub
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
