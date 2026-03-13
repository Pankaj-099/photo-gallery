import React from 'react'

function PhotoCard({ photo, isFavourited, onToggleFavourite }) {
  const imageUrl = `https://picsum.photos/id/${photo.id}/400/300`

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={imageUrl}
          alt={`Photo by ${photo.author}`}
          className="w-full h-52 object-cover"
          loading="lazy"
        />

        {/* Heart button overlaid on the image */}
        <button
          onClick={() => onToggleFavourite(photo.id)}
          aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
          className="absolute top-2 right-2 p-2 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 transition-all duration-200 shadow-sm"
        >
          {isFavourited ? (
            // Filled heart — photo is a favourite
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5 text-red-500"
            >
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
          ) : (
            // Outline heart — not yet favourited
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-500 hover:text-red-400 transition-colors"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Author name below the image */}
      <div className="p-3">
        <p className="text-sm font-medium text-gray-700 truncate">{photo.author}</p>
      </div>
    </div>
  )
}

export default PhotoCard
