import Link from 'next/link'
import { books } from '../data'

const SITE_URL = 'https://vyrm.space'

export const metadata = {
  title: 'About Tanvir Khan & The Signal Collection | VYRM',
  description:
    'Learn about Tanvir Khan, the Mumbai-based author and builder behind Absconded, The Signal Collection, and the Universal Reader.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
}

const faqs = [
  {
    q: 'What is Absconded / VYRM Scriptorium?',
    a: 'Absconded is a free digital manuscript library created by Mumbai-based author and builder Tanvir Khan. It publishes original novels, builder memoirs, and cyber-thrillers alongside an offline-capable Universal Reader.',
  },
  {
    q: 'Are all original manuscripts free to read?',
    a: 'Yes. All 18 original manuscripts, novels, and short stories in The Signal Collection are free to read in full on the web.',
  },
  {
    q: 'How does the Universal Reader work with privacy?',
    a: 'Custom EPUB, TXT, and Markdown files you open in the Universal Reader are processed 100% locally in your browser. No private document content is uploaded to any server.',
  },
  {
    q: 'How can I contact the author?',
    a: 'You can reach Tanvir Khan directly on X (Twitter) at @ritmir11 or via GitHub at github.com/habibixyz/Absconded.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  url: `${SITE_URL}/about`,
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#d4d4d4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />

      <main className="max-w-3xl mx-auto px-6 py-16 leading-relaxed">
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center text-xs tracking-widest text-[#a3a3a3] hover:text-white uppercase transition-colors mb-6"
          >
            ← Back to Scriptorium
          </Link>
          <h1 className="text-3xl sm:text-4xl font-serif italic text-white mb-3">
            About Absconded &amp; Tanvir Khan
          </h1>
          <p className="text-xs tracking-[0.2em] uppercase text-[#888888]">
            Mumbai · Independent Digital Publishing
          </p>
        </div>

        <div className="space-y-8 text-sm text-[#b5b5b5]">
          <section className="flex flex-col sm:flex-row gap-6 items-start">
            <img
              src="/author.png"
              alt="Tanvir Khan"
              className="w-24 h-24 rounded-full object-cover grayscale border border-white/10 shrink-0"
            />
            <div className="space-y-3">
              <h2 className="text-base font-semibold text-white">The Author &amp; Builder</h2>
              <p>
                <strong>Tanvir Khan</strong> is a Mumbai-based builder and independent author. After
                years inside traditional corporate supply chains, he began writing and shipping
                software on the internet—documenting the transition in <em>Absconded</em>,{' '}
                <em>The Build Log</em>, and <em>The Signal and the Stairs</em>, alongside original
                fiction including <em>Silent Protocol</em>, <em>The Room Between Lives</em>, and{' '}
                <em>The Mask Beneath</em>.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white mb-3">
              Original Works ({books.length} Titles)
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {books.map((book) => (
                <li key={book.id}>
                  <Link
                    href={`/books/${book.id}`}
                    className="text-[#d4d4d4] hover:text-white underline underline-offset-4 decoration-white/20"
                  >
                    {book.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white mb-4">Frequently Asked Questions</h2>
            <div className="space-y-5">
              {faqs.map((faq) => (
                <div key={faq.q} className="border-b border-white/5 pb-4">
                  <h3 className="text-sm font-semibold text-white mb-1">{faq.q}</h3>
                  <p className="text-sm text-[#a3a3a3]">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-base font-semibold text-white mb-2">Contact</h2>
            <p>
              Reach out on X/Twitter at{' '}
              <a
                href="https://x.com/ritmir11"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 hover:underline"
              >
                @ritmir11
              </a>{' '}
              or explore the source repository on{' '}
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
    </div>
  )
}
