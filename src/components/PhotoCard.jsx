import React, { useState } from 'react'

/**
 * PhotoCard
 * Renders a single photo with author name and a heart-toggle button.
 *
 * Props:
 *   photo      – photo object from the Picsum API
 *   isFav      – boolean, whether this photo is currently favourited
 *   onToggle   – callback fired when the heart button is clicked
 *   style      – optional inline style (used for stagger animation delays)
 */
function PhotoCard({ photo, isFav, onToggle, style }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [heartAnim, setHeartAnim] = useState(false)

  const imageUrl = `https://picsum.photos/id/${photo.id}/400/300`

  const handleHeartClick = () => {
    // trigger tiny scale-pop animation
    setHeartAnim(true)
    onToggle(photo.id)
  }

  const handleAnimEnd = () => setHeartAnim(false)

  return (
    <article
      className="card-appear group relative bg-cream-50 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
      style={style}
    >
      {/* Image wrapper with aspect ratio */}
      <div className="relative w-full overflow-hidden bg-cream-200" style={{ paddingBottom: '75%' }}>
        {/* skeleton shimmer while image loads */}
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-cream-200 via-cream-100 to-cream-200 animate-pulse" />
        )}

        <img
          src={imageUrl}
          alt={`Photo by ${photo.author}`}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* subtle dark vignette on hover */}
        <div className="absolute inset-0 bg-ink-900 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Card footer */}
      <div className="flex items-center justify-between px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-body text-sm font-medium text-ink-700 truncate leading-tight">
            {photo.author}
          </p>
          <p className="font-mono text-xs text-ink-300 mt-0.5">
            #{photo.id}
          </p>
        </div>

        {/* Heart button */}
        <button
          onClick={handleHeartClick}
          onAnimationEnd={handleAnimEnd}
          aria-label={isFav ? `Remove ${photo.author} from favourites` : `Add ${photo.author} to favourites`}
          aria-pressed={isFav}
          className={`ml-2 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 ${
            isFav
              ? 'bg-accent/10 text-accent hover:bg-accent/20'
              : 'bg-transparent text-ink-300 hover:text-accent hover:bg-accent/10'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`w-4.5 h-4.5 transition-transform ${heartAnim ? 'animate-pulse-heart' : ''}`}
            style={{ width: '18px', height: '18px' }}
            fill={isFav ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={isFav ? '0' : '2'}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default PhotoCard
