import React from 'react'

/**
 * SearchBar
 * Controlled text input for filtering photos by author name.
 *
 * Props:
 *   value    – current search string
 *   onChange – handler from parent (wrapped in useCallback)
 */
function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md">
      {/* Search icon */}
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300 pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: '16px', height: '16px' }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search by author…"
        aria-label="Search photos by author name"
        className="w-full pl-10 pr-10 py-2.5 bg-cream-50 border border-cream-200 rounded-sm text-sm font-body text-ink-700 placeholder-ink-300 focus:outline-none focus:border-ink-500 focus:ring-1 focus:ring-ink-500 transition-colors duration-200"
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={() => onChange({ target: { value: '' } })}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-700 transition-colors duration-150"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: '14px', height: '14px' }}
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default SearchBar
