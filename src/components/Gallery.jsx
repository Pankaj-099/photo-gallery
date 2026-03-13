import React, { useReducer, useState, useCallback, useMemo } from 'react'
import useFetchPhotos from '../hooks/useFetchPhotos'
import favouritesReducer, { getInitialFavourites } from '../context/favouritesReducer'
import PhotoCard from './PhotoCard'

function Gallery() {
  // Fetch photos using the custom hook — no fetch logic lives in this component
  const { photos, loading, error } = useFetchPhotos()

  // Manage search input as local state — simple string, no reducer needed here
  const [searchQuery, setSearchQuery] = useState('')

  // Favourites are managed with useReducer because we have distinct add/remove
  // actions and the logic should be separate from the UI
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    undefined,
    getInitialFavourites  // lazy init reads from localStorage
  )

  // useCallback: the handler reference stays stable across re-renders
  // Without this, a new function would be created on every render,
  // which could cause unnecessary re-renders in child components
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value)
  }, [])

  // useMemo: filtered list is only recalculated when photos or searchQuery changes
  // Without this, the filter would run on every render — including renders
  // triggered by unrelated state like toggling a favourite
  const filteredPhotos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return photos
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(query)
    )
  }, [photos, searchQuery])

  // Toggle a photo as favourite or unfavourite it
  const handleToggleFavourite = useCallback((id) => {
    const isFav = favourites.includes(id)
    dispatch({
      type: isFav ? 'REMOVE_FAVOURITE' : 'ADD_FAVOURITE',
      id,
    })
  }, [favourites])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h1 className="text-2xl font-bold text-gray-800">📷 Photo Gallery</h1>

          {/* Search input */}
          <div className="relative w-full sm:w-72">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search by author..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50"
            />
          </div>
        </div>

        {/* Favourites count shown in header */}
        {favourites.length > 0 && (
          <div className="max-w-6xl mx-auto px-4 pb-2">
            <span className="text-xs text-red-500 font-medium">
              ❤️ {favourites.length} photo{favourites.length !== 1 ? 's' : ''} favourited
            </span>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 py-8">

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-500 text-sm">Loading photos...</p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-24 gap-2">
            <p className="text-red-500 font-medium text-lg">Oops, something went wrong.</p>
            <p className="text-gray-400 text-sm">{error}</p>
          </div>
        )}

        {/* Empty search result */}
        {!loading && !error && filteredPhotos.length === 0 && searchQuery && (
          <div className="flex flex-col items-center justify-center py-24 gap-2">
            <p className="text-gray-500 text-lg">No photos found for "{searchQuery}"</p>
            <p className="text-gray-400 text-sm">Try a different author name.</p>
          </div>
        )}

        {/* Photo grid */}
        {!loading && !error && filteredPhotos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredPhotos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavourited={favourites.includes(photo.id)}
                onToggleFavourite={handleToggleFavourite}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Gallery
