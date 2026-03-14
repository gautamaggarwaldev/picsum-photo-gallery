# Framelight — Photo Gallery

A React + Vite photo gallery app built as part of a frontend internship pre-screening assignment.

## Tech Stack

- **React 18** — functional components with hooks only
- **Vite** — fast dev server and build tool
- **Tailwind CSS** — all styling, zero component libraries

## Features

- Fetches 30 photos from the [Picsum Photos API](https://picsum.photos/v2/list?limit=30) on load
- Shows a loading spinner during fetch, and a clear error message on failure
- Responsive grid: 4 columns on desktop, 2 on tablet, 1 on mobile
- Real-time author search (no API call on search, filters already-fetched data)
- Heart-toggle favourites managed with `useReducer`, persisted in `localStorage`
- Data logic isolated in a custom hook (`useFetchPhotos`)
- `useCallback` on the search handler, `useMemo` for the filtered photo list

## Project Structure

```
src/
├── hooks/
│   ├── useFetchPhotos.js       # Custom hook — returns { photos, loading, error }
│   └── favouritesReducer.js    # Reducer + action types for favourites
├── components/
│   ├── Gallery.jsx             # Main grid, owns search + favourites state
│   ├── PhotoCard.jsx           # Individual photo card with heart toggle
│   └── SearchBar.jsx           # Controlled search input
├── App.jsx                     # Root layout (header, main, footer)
├── main.jsx                    # Entry point
└── index.css                   # Tailwind directives + global styles
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Key Implementation Details

### `useFetchPhotos` (custom hook)
Encapsulates the fetch lifecycle. Uses a `cancelled` flag to prevent state updates on unmounted components. Returns `{ photos, loading, error }`.

### `favouritesReducer`
Handles two actions:
- `TOGGLE_FAVOURITE` — adds or removes a photo id, then immediately syncs to `localStorage`
- `LOAD_FROM_STORAGE` — used on first render to rehydrate from `localStorage`

`useReducer` was chosen over `useState` because the toggling logic (add vs remove) is conditional and belongs in a pure reducer function, keeping the component clean.

### `useCallback` on search handler
The handler reference stays stable across renders so `SearchBar` doesn't receive a new function object unnecessarily every render cycle.

### `useMemo` for filtered list
The filter computation only re-runs when `photos` or `query` changes — not on unrelated state changes like a heart toggle. This is especially valuable when the photo list is large.
