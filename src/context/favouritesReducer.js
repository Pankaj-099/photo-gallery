// Reads from localStorage when the reducer first initializes
// so favourites survive a page refresh
export function getInitialFavourites() {
  try {
    const saved = localStorage.getItem('favourites')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// Saves updated list to localStorage after every change
function saveFavourites(list) {
  try {
    localStorage.setItem('favourites', JSON.stringify(list))
  } catch {
    // localStorage might be unavailable in some private browsers — fail silently
  }
}

// The reducer handles two actions:
//   ADD_FAVOURITE  — adds a photo id to the list
//   REMOVE_FAVOURITE — removes it
// Using useReducer instead of useState here because the toggle logic
// depends on the previous state, and keeping that logic outside the component
// makes it easier to test and reason about later.
function favouritesReducer(state, action) {
  let updatedList

  switch (action.type) {
    case 'ADD_FAVOURITE':
      updatedList = [...state, action.id]
      saveFavourites(updatedList)
      return updatedList

    case 'REMOVE_FAVOURITE':
      updatedList = state.filter((id) => id !== action.id)
      saveFavourites(updatedList)
      return updatedList

    default:
      return state
  }
}

export default favouritesReducer
