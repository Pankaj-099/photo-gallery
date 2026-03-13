import { useState, useEffect } from 'react'

// Custom hook to fetch photos from Picsum API
// Returns photos array, loading state, and any error message
function useFetchPhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchPhotos() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('https://picsum.photos/v2/list?limit=30')

        if (!response.ok) {
          throw new Error(`Something went wrong: ${response.status}`)
        }

        const data = await response.json()

        // Only update state if this effect is still active
        if (!cancelled) {
          setPhotos(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load photos. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    // Cleanup: if the component unmounts before fetch completes, don't set state
    return () => {
      cancelled = true
    }
  }, [])

  return { photos, loading, error }
}

export default useFetchPhotos
