'use client'

import { useState } from 'react'

const COLOR_MAP = {
  amber: { label: 'Amber (Wisdom)', bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/40', dot: 'bg-amber-400' },
  emerald: { label: 'Emerald (Insight)', bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/40', dot: 'bg-emerald-400' },
  cyan: { label: 'Cyan (Concept)', bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/40', dot: 'bg-cyan-400' },
  rose: { label: 'Rose (Quote)', bg: 'bg-rose-500/20', text: 'text-rose-400', border: 'border-rose-500/40', dot: 'bg-rose-400' },
}

export default function HighlightsDrawer({
  isOpen,
  onClose,
  highlights = [],
  onDeleteHighlight,
  onUpdateNote,
  onSelectHighlight,
  currentBookId
}) {
  const [filterColor, setFilterColor] = useState('all')
  const [filterBook, setFilterBook] = useState(currentBookId || 'all')
  const [editingNoteId, setEditingNoteId] = useState(null)
  const [noteDraft, setNoteDraft] = useState('')
  const [copiedExport, setCopiedExport] = useState(false)

  if (!isOpen) return null

  // Unique books in highlights
  const availableBooks = Array.from(
    new Map(highlights.map(h => [h.bookId, h.bookTitle])).entries()
  ).map(([id, title]) => ({ id, title }))

  const filteredHighlights = highlights.filter(h => {
    const matchColor = filterColor === 'all' || h.color === filterColor
    const matchBook = filterBook === 'all' || h.bookId === filterBook
    return matchColor && matchBook
  })

  // Export highlights to Markdown
  const handleExportMarkdown = () => {
    if (highlights.length === 0) return

    let md = `# Absconded — Reader Highlights & Margin Notes\n`
    md += `*Exported on ${new Date().toLocaleDateString('en-US', { dateStyle: 'medium' })}*\n\n---\n\n`

    const grouped = {}
    filteredHighlights.forEach(h => {
      const bookKey = h.bookTitle || 'Unknown Manuscript'
      if (!grouped[bookKey]) grouped[bookKey] = {}
      const chapKey = h.chapterTitle || 'General'
      if (!grouped[bookKey][chapKey]) grouped[bookKey][chapKey] = []
      grouped[bookKey][chapKey].push(h)
    })

    Object.entries(grouped).forEach(([book, chapters]) => {
      md += `## 📖 ${book}\n\n`
      Object.entries(chapters).forEach(([chap, items]) => {
        md += `### ${chap}\n\n`
        items.forEach(item => {
          const colorMeta = COLOR_MAP[item.color] || COLOR_MAP.amber
          md += `> "${item.text}"\n`
          md += `> — *[${colorMeta.label}]*\n\n`
          if (item.note) {
            md += `**Margin Note:** ${item.note}\n\n`
          }
          md += `---\n\n`
        })
      })
    })

    navigator.clipboard.writeText(md)
    setCopiedExport(true)
    setTimeout(() => setCopiedExport(false), 2500)
  }

  const startEditNote = (highlight) => {
    setEditingNoteId(highlight.id)
    setNoteDraft(highlight.note || '')
  }

  const saveNote = (id) => {
    if (onUpdateNote) {
      onUpdateNote(id, noteDraft.trim())
    }
    setEditingNoteId(null)
    setNoteDraft('')
  }

  return (
    <div className="fixed inset-0 z-[88] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md fade-in">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-[#080808] border border-white/15 rounded-xl p-4 sm:p-7 shadow-2xl relative overflow-hidden max-h-[92vh] sm:max-h-[85vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h2 className="text-xs uppercase tracking-[0.25em] text-white font-mono font-medium">
              Highlights & Margin Notes ({filteredHighlights.length})
            </h2>
          </div>
          
          <div className="flex items-center gap-2">
            {filteredHighlights.length > 0 && (
              <button
                onClick={handleExportMarkdown}
                className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-[0.15em] text-white/90 bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors flex items-center gap-1.5"
                title="Copy formatted Markdown to clipboard"
              >
                {copiedExport ? (
                  <>
                    <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-emerald-400">Copied MD!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3 h-3 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    <span>Export MD</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={onClose}
              className="text-secondary hover:text-white transition-colors text-sm px-2 py-1"
              aria-label="Close Highlights"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/5 text-[10px] font-mono">
          {/* Color Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setFilterColor('all')}
              className={`px-2 py-0.5 rounded transition-colors ${
                filterColor === 'all'
                  ? 'bg-white text-black font-semibold'
                  : 'text-white/60 hover:text-white bg-white/5'
              }`}
            >
              All Colors
            </button>
            {Object.entries(COLOR_MAP).map(([colKey, colVal]) => (
              <button
                key={colKey}
                onClick={() => setFilterColor(colKey)}
                className={`px-2 py-0.5 rounded flex items-center gap-1.5 transition-colors ${
                  filterColor === colKey
                    ? `${colVal.bg} ${colVal.text} border ${colVal.border}`
                    : 'text-white/60 hover:text-white bg-white/5'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${colVal.dot}`} />
                <span className="capitalize">{colKey}</span>
              </button>
            ))}
          </div>

          {/* Book Selector (if multiple books exist) */}
          {availableBooks.length > 1 && (
            <select
              value={filterBook}
              onChange={(e) => setFilterBook(e.target.value)}
              className="bg-black/60 border border-white/15 text-white/80 rounded px-2 py-1 text-[10px] focus:outline-none focus:border-white/40"
            >
              <option value="all">All Manuscripts ({highlights.length})</option>
              {availableBooks.map(b => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
          )}
        </div>

        {/* Highlights List */}
        <div className="overflow-y-auto space-y-4 pr-1 flex-1">
          {filteredHighlights.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="flex justify-center">
                <svg className="w-8 h-8 text-secondary/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <p className="text-sm font-serif italic text-secondary">No highlights found.</p>
              <p className="text-xs text-secondary/50 max-w-xs mx-auto leading-relaxed">
                Select any text while reading to apply multi-color highlights or attach private margin notes.
              </p>
            </div>
          ) : (
            filteredHighlights.map((hl) => {
              const colorConfig = COLOR_MAP[hl.color] || COLOR_MAP.amber
              const isEditing = editingNoteId === hl.id

              return (
                <div
                  key={hl.id}
                  className="group border border-white/10 hover:border-white/25 rounded-lg p-4 bg-white/[0.02] hover:bg-white/[0.04] transition-all flex flex-col gap-3"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`px-2 py-0.5 text-[8px] font-mono uppercase tracking-[0.15em] rounded ${colorConfig.bg} ${colorConfig.text} border ${colorConfig.border}`}>
                        {colorConfig.label.split(' ')[0]}
                      </span>
                      <span className="text-[9px] font-mono text-secondary tracking-widest uppercase">
                        {hl.bookTitle} · {hl.chapterTitle || 'Chapter'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          if (onSelectHighlight) {
                            onSelectHighlight(hl)
                            onClose()
                          }
                        }}
                        className="text-[9px] font-mono uppercase tracking-widest text-white/60 hover:text-white px-2 py-1 bg-white/5 hover:bg-white/10 rounded transition-colors"
                        title="Jump to passage"
                      >
                        Jump →
                      </button>

                      <button
                        onClick={() => onDeleteHighlight && onDeleteHighlight(hl.id)}
                        className="text-secondary/40 hover:text-red-400 text-xs p-1 transition-colors"
                        title="Delete highlight"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {/* Highlight Text Quote */}
                  <blockquote 
                    onClick={() => {
                      if (onSelectHighlight) {
                        onSelectHighlight(hl)
                        onClose()
                      }
                    }}
                    className={`text-sm sm:text-base font-serif italic text-white/95 border-l-2 pl-3 py-0.5 cursor-pointer leading-relaxed ${
                      hl.color === 'amber' ? 'border-amber-400/70' :
                      hl.color === 'emerald' ? 'border-emerald-400/70' :
                      hl.color === 'cyan' ? 'border-cyan-400/70' :
                      'border-rose-400/70'
                    }`}
                  >
                    "{hl.text}"
                  </blockquote>

                  {/* Margin Note Section */}
                  {isEditing ? (
                    <div className="mt-1 space-y-2 bg-black/40 border border-white/15 rounded p-3">
                      <label className="text-[9px] font-mono uppercase tracking-widest text-white/60 block">
                        Margin Note / Reflection
                      </label>
                      <textarea
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="Write your margin thought or citation..."
                        rows={2}
                        className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white placeholder-secondary/50 focus:outline-none focus:border-white/30 resize-none font-sans"
                        autoFocus
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setEditingNoteId(null)}
                          className="px-2.5 py-1 text-[9px] font-mono uppercase text-secondary hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => saveNote(hl.id)}
                          className="px-3 py-1 text-[9px] font-mono uppercase tracking-widest text-black bg-white hover:bg-white/90 rounded font-semibold"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-3 pt-2 border-t border-white/5">
                      {hl.note ? (
                        <div className="flex items-start gap-2 flex-1">
                          <svg className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                          </svg>
                          <p className="text-xs text-white/80 font-sans leading-relaxed">
                            {hl.note}
                          </p>
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono italic text-secondary/40">No margin note attached</span>
                      )}

                      <button
                        onClick={() => startEditNote(hl)}
                        className="text-[9px] font-mono uppercase tracking-widest text-white/50 hover:text-white underline underline-offset-2 shrink-0"
                      >
                        {hl.note ? 'Edit Note' : '+ Add Note'}
                      </button>
                    </div>
                  )}

                  {/* Card Footer */}
                  <div className="text-[8px] font-mono text-secondary/50 uppercase tracking-widest flex items-center justify-between">
                    <span>{hl.dateFormatted || 'Recorded'}</span>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        {filteredHighlights.length > 0 && (
          <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[8px] tracking-[0.15em] uppercase font-mono text-secondary/50">
            <span>Saved 100% locally & privately</span>
            <span>Click any quote to jump directly to chapter</span>
          </div>
        )}
      </div>
    </div>
  )
}
