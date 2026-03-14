import { useState, useEffect } from 'react'

/**
 * useFetchPhotos
 * Fetches a list of photos from the Picsum Photos API.
 * Returns { photos, loading, error } for the consuming component.
 */
function useFetchPhotos(limit = 30) {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false // guard against setting state on unmounted component

    const fetchPhotos = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://picsum.photos/v2/list?limit=${limit}`
        )

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()

        if (!cancelled) {
          setPhotos(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong while fetching photos.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    return () => {
      cancelled = true
    }
  }, [limit])

  return { photos, loading, error }
}

export default useFetchPhotos
