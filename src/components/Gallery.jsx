import React, { useCallback, useMemo, useReducer, useEffect, useState } from 'react'
import useFetchPhotos from '../hooks/useFetchPhotos'
import { favouritesReducer, ACTIONS, STORAGE_KEY } from '../hooks/favouritesReducer'
import PhotoCard from './PhotoCard'
import SearchBar from './SearchBar'

/**
 * Gallery
 * The main content area. Owns:
 *   - data fetching (via useFetchPhotos)
 *   - favourites state (via useReducer)
 *   - search query state
 *   - filtered photo list (via useMemo)
 *   - search handler (via useCallback)
 */
function Gallery() {
  const { photos, loading, error } = useFetchPhotos(30)

  // ── Favourites ────────────────────────────────────────────────────────────
  // useReducer instead of useState because favourites involve conditional
  // branching logic (add vs remove) that belongs in a pure reducer, and we
  // also need a LOAD_FROM_STORAGE action to hydrate from localStorage.
  const [favourites, dispatch] = useReducer(favouritesReducer, [])

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        dispatch({ type: ACTIONS.LOAD_FROM_STORAGE, payload: JSON.parse(stored) })
      }
    } catch {
      // corrupted storage – start fresh
    }
  }, [])

  // ── Search ────────────────────────────────────────────────────────────────
  const [query, setQuery] = useState('')

  /**
   * useCallback: memoises the handler so its reference stays stable across
   * renders. Without it, SearchBar would receive a new function object on
   * every render, potentially causing unnecessary re-renders of the input.
   */
  const handleSearchChange = useCallback((e) => {
    setQuery(e.target.value)
  }, [])

  /**
   * useMemo: recomputes the filtered list only when `photos` or `query`
   * changes. Without it the filter runs on every render, even when nothing
   * relevant changed (e.g. a heart toggle).
   */
  const filteredPhotos = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return photos
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(trimmed)
    )
  }, [photos, query])

  // ── Derived counts ────────────────────────────────────────────────────────
  const favCount = favourites.length

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <section className="w-full">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <SearchBar value={query} onChange={handleSearchChange} />

        <div className="flex items-center gap-1.5 text-sm font-body text-ink-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-accent"
            style={{ width: '14px', height: '14px' }}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>
            {favCount} {favCount === 1 ? 'favourite' : 'favourites'}
          </span>
          <span className="mx-1.5 text-cream-200">|</span>
          <span>{filteredPhotos.length} photos</span>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
          <div className="w-8 h-8 border-2 border-cream-200 border-t-accent rounded-full animate-spin-slow" />
          <p className="font-body text-sm text-ink-300 tracking-wide">Loading photos…</p>
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-24 gap-3 animate-fade-in">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
              style={{ width: '20px', height: '20px' }}
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <p className="font-body text-sm text-ink-500 text-center max-w-xs">
            Could not load photos. {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-1 text-xs font-body font-medium text-accent underline underline-offset-2 hover:text-accent-dark transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty search result */}
      {!loading && !error && filteredPhotos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-3 animate-fade-in">
          <p className="font-display text-lg text-ink-500 italic">No authors match "{query}"</p>
          <button
            onClick={() => setQuery('')}
            className="text-xs font-body text-accent underline underline-offset-2 hover:text-accent-dark transition-colors"
          >
            Clear search
          </button>
        </div>
      )}

      {/* Photo grid */}
      {!loading && !error && filteredPhotos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFav={favourites.includes(photo.id)}
              onToggle={(id) =>
                dispatch({ type: ACTIONS.TOGGLE_FAVOURITE, payload: id })
              }
              style={{
                animationDelay: `${Math.min(index * 40, 600)}ms`,
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Gallery
