import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service & Content Notice | VYRM',
  description:
    'Terms of service, copyright notice, public domain attribution, and fiction disclaimer for Absconded and VYRM Scriptorium.',
  alternates: {
    canonical: 'https://vyrm.space/terms',
  },
}

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="text-xs text-[#737373] tracking-widest uppercase">
          Last updated: December 2026
        </p>
      </div>

      <div className="space-y-8 text-sm text-[#a3a3a3]">
        <section>
          <h2 className="text-base font-semibold text-white mb-2">1. Acceptance of Terms</h2>
          <p>
            By accessing or reading on <strong>Absconded / VYRM</strong> (
            <code className="text-white">vyrm.space</code>), you agree to these Terms of Service
            and our{' '}
            <Link href="/privacy" className="text-amber-500 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">
            2. Original Manuscripts &amp; Intellectual Property
          </h2>
          <p>
            All original manuscripts, novels, short stories, artwork, and site design published
            under the Signal Collection are © 2026 Tanvir Khan / VYRM Press. You are welcome to
            read, quote with attribution, and share links freely for personal, non-commercial use.
            Republishing or redistributing full works commercially without written permission is
            prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">
            3. Public Domain Classics (Universal Reader)
          </h2>
          <p>
            Works accessed through the Universal Reader&apos;s classics catalog are sourced from
            public domain archives (including Project Gutenberg) and remain subject to their
            respective public domain status and source licenses.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">4. Fiction Disclaimer</h2>
          <p>
            Original thrillers and fictional works in the Signal Collection (such as{' '}
            <em>The Mask Beneath</em>, <em>Silent Protocol</em>, <em>The Room Between Lives</em>,
            and the Signal Collection short stories) are works of fiction. Any resemblance to
            actual persons, organizations, or events is coincidental. Content on this site does not
            constitute financial, legal, or investment advice.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">
            5. Availability &amp; External Links
          </h2>
          <p>
            This library is provided &ldquo;as is&rdquo; without warranties of uninterrupted
            availability. External links (such as Amazon, X/Twitter, GitHub, or third-party
            advertising) are governed by their own terms and privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-white mb-2">6. Contact</h2>
          <p>
            For permissions, takedown requests, or questions, contact Tanvir Khan on X/Twitter at{' '}
            <a
              href="https://x.com/ritmir11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:underline"
            >
              @ritmir11
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  )
}
