import React from 'react'
import Gallery from './components/Gallery'

function App() {
  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      {/* ── Header ── */}
      <header className="border-b border-cream-200 bg-cream-50 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          {/* Wordmark */}
          <div className="flex items-center gap-2.5">
            <span className="w-5 h-5 rounded-sm bg-accent block flex-shrink-0" aria-hidden="true" />
            <span className="font-display text-xl font-semibold tracking-tight text-ink-900">
              Framelight
            </span>
          </div>

          {/* Subtle tagline */}
          <p className="hidden sm:block font-body text-xs text-ink-300 tracking-widest uppercase">
            Photo Gallery
          </p>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page heading */}
        <div className="mb-10 animate-slide-up">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-900 leading-tight">
            Browse the collection
          </h1>
          <p className="mt-2 font-body text-sm text-ink-500 max-w-sm">
            30 photos via Picsum — search by author, save your favourites.
          </p>
        </div>

        {/* Gallery */}
        <Gallery />
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-cream-200 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          <span className="font-mono text-xs text-ink-300">
            Photos courtesy of{' '}
            <a
              href="https://picsum.photos"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink-500 transition-colors"
            >
              picsum.photos
            </a>
          </span>
          <span className="font-mono text-xs text-ink-300">Framelight © 2026</span>
        </div>
      </footer>
    </div>
  )
}

export default App
