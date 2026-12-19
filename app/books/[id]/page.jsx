import Link from 'next/link'
import { notFound } from 'next/navigation'
import { books } from '../../data'
import CookieSettingsButton from '../../components/CookieSettingsButton'

const SITE_URL = 'https://vyrm.space'

export function generateStaticParams() {
  return books.map((book) => ({ id: book.id }))
}

function getWordCount(book) {
  let words = 0
  for (const section of book.sections || []) {
    for (const block of section.content || []) {
      if (block.text) {
        words += block.text.trim().split(/\s+/).filter(Boolean).length
      }
    }
  }
  return words
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const book = books.find((b) => b.id === id)
  if (!book) return {}

  const url = `${SITE_URL}/books/${book.id}`
  const title = `${book.title} — ${book.subtitle}`
  const image = book.coverImage ? `${SITE_URL}${book.coverImage}` : `${SITE_URL}/og-image.png`

  return {
    title,
    description: book.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'book',
      url,
      title: `${book.title} | Absconded by VYRM`,
      description: book.description,
      authors: ['Tanvir Khan'],
      images: [
        {
          url: image,
          width: 1024,
          height: 1024,
          alt: `${book.title} cover art`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${book.title} | Absconded by VYRM`,
      description: book.description,
      creator: '@ritmir11',
      images: [image],
    },
  }
}

export default async function BookEditionPage({ params }) {
  const { id } = await params
  const book = books.find((b) => b.id === id)
  if (!book) notFound()

  const wordCount = getWordCount(book)
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 220))
  const bookUrl = `${SITE_URL}/books/${book.id}`
  const imageUrl = book.coverImage ? `${SITE_URL}${book.coverImage}` : `${SITE_URL}/og-image.png`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        '@id': `${bookUrl}#book`,
        name: book.title,
        alternateName: book.subtitle,
        description: book.description,
        url: bookUrl,
        image: imageUrl,
        inLanguage: 'en',
        isAccessibleForFree: true,
        bookFormat: 'https://schema.org/EBook',
        author: {
          '@type': 'Person',
          name: book.author || 'Tanvir Khan',
          url: `${SITE_URL}/about`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'VYRM Press',
        },
        hasPart: (book.sections || []).map((section, idx) => ({
          '@type': 'Chapter',
          position: idx + 1,
          name: section.title,
          url: `${bookUrl}#chapter-${section.id}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Shelf', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: book.title, item: bookUrl },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] selection:bg-white/10 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-white/5">
        <nav
          aria-label="Primary"
          className="max-w-5xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-[#888888]"
        >
          <Link href="/" className="hover:text-white transition-colors">
            ← Absconded Library
          </Link>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={`/?book=${book.id}`}
              className="text-white border border-white/20 hover:border-white/50 px-3 py-1.5 rounded-full transition-colors"
            >
              Interactive Reader
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">
        {/* Book Header */}
        <header className="mb-16 pb-12 border-b border-white/10">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {book.coverImage && (
              <img
                src={book.coverImage}
                alt={`${book.title} cover art`}
                className="w-40 sm:w-48 aspect-[2/3] object-cover rounded border border-white/10 shadow-2xl shrink-0"
              />
            )}
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#888888] mb-3">
                {book.subtitle}
              </p>
              <h1 className="text-3xl sm:text-5xl font-serif italic text-white mb-4 leading-tight">
                {book.title}
              </h1>
              <p className="text-xs tracking-[0.2em] uppercase text-[#888888] mb-5">
                By {book.author || 'Tanvir Khan'} · {book.sections?.length || 0} Chapters ·{' '}
                {wordCount.toLocaleString()} Words · ~{readingMinutes} min read
              </p>
              <p className="text-sm text-[#b5b5b5] leading-relaxed mb-6">{book.description}</p>
              {book.coverQuote && (
                <blockquote className="text-sm font-serif italic text-[#999999] border-l-2 border-white/15 pl-4 mb-6">
                  {book.coverQuote}
                </blockquote>
              )}
              <Link
                href={`/?book=${book.id}`}
                className="inline-block px-6 py-3 bg-white text-black hover:bg-white/90 rounded-full text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors"
              >
                Open in Interactive Reader (Audio &amp; Highlights)
              </Link>
            </div>
          </div>
        </header>

        {/* Table of Contents */}
        <nav aria-label="Table of Contents" className="mb-16 p-6 border border-white/10 rounded-lg bg-white/[0.02]">
          <h2 className="text-[10px] tracking-[0.3em] uppercase text-[#888888] mb-4">
            Table of Contents
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            {(book.sections || []).map((section) => (
              <li key={section.id}>
                <a
                  href={`#chapter-${section.id}`}
                  className="text-[#b5b5b5] hover:text-white transition-colors font-serif"
                >
                  <span className="text-[10px] font-mono text-[#777777] mr-2">
                    {section.label || section.number}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Full Readable Manuscript */}
        <div className="space-y-20">
          {(book.sections || []).map((section) => (
            <article
              key={section.id}
              id={`chapter-${section.id}`}
              className="scroll-mt-24 pb-16 border-b border-white/5 last:border-b-0"
            >
              <header className="mb-8">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#888888] mb-2">
                  {section.label}
                </p>
                <h2 className="text-2xl sm:text-3xl font-serif italic text-white">
                  {section.title}
                </h2>
                {section.epigraph && (
                  <blockquote className="mt-4 text-sm font-serif italic text-[#999999]">
                    “{section.epigraph}”
                  </blockquote>
                )}
              </header>

              {section.illustration && (
                <figure className="my-8">
                  <img
                    src={section.illustration}
                    alt={section.illustrationCaption || section.title}
                    className="w-full rounded border border-white/10"
                  />
                  {section.illustrationCaption && (
                    <figcaption className="mt-2 text-xs text-[#777777] italic text-center">
                      {section.illustrationCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="space-y-6 font-serif text-base sm:text-lg leading-relaxed text-[#d4d4d4]">
                {(section.content || []).map((block, idx) => {
                  if (block.type === 'p') {
                    return <p key={idx}>{block.text}</p>
                  }
                  if (block.type === 'heading') {
                    return (
                      <h3 key={idx} className="text-xl font-serif italic text-white pt-4">
                        {block.text}
                      </h3>
                    )
                  }
                  if (block.type === 'pull') {
                    return (
                      <blockquote
                        key={idx}
                        className="my-8 pl-6 border-l-2 border-white/20 text-xl font-serif italic text-white/90"
                      >
                        {block.text}
                      </blockquote>
                    )
                  }
                  if (block.type === 'terminal') {
                    return (
                      <pre
                        key={idx}
                        className="my-6 p-4 bg-white/[0.03] border border-white/10 rounded text-xs font-mono text-[#c8ff00] whitespace-pre-wrap"
                      >
                        {block.text}
                      </pre>
                    )
                  }
                  if (block.type === 'twist') {
                    return (
                      <div
                        key={idx}
                        className="my-6 p-4 border border-sky-500/20 bg-sky-500/[0.03] rounded text-xs font-mono uppercase tracking-wider text-sky-400"
                      >
                        ↳ {block.text}
                      </div>
                    )
                  }
                  if (block.type === 'portrait') {
                    return (
                      <div key={idx} className="pt-8 flex flex-col items-center gap-3 text-center">
                        <img
                          src="/author.png"
                          alt="Tanvir Khan"
                          className="w-24 h-24 rounded-full object-cover grayscale"
                        />
                        <span className="text-xs tracking-[0.3em] uppercase text-[#888888]">
                          Tanvir Khan · Mumbai
                        </span>
                      </div>
                    )
                  }
                  return null
                })}
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="py-16 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.2em] text-[#888888] uppercase">
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/" className="hover:text-white transition-colors">Shelf</Link>
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <CookieSettingsButton className="hover:text-white transition-colors uppercase cursor-pointer" />
          </div>
          <div className="text-[#666666]">Absconded by VYRM · © 2026 · Tanvir Khan</div>
        </div>
      </footer>
    </div>
  )
}
