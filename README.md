# Photo Gallery

A React + Vite photo gallery app built for the Celebrare frontend internship pre-screening assignment.

## Tech Stack

- React 18
- Vite
- Tailwind CSS

## Features

- Fetches 30 photos from Picsum Photos API on load
- Responsive grid: 4 columns (desktop) → 2 columns (tablet) → 1 column (mobile)
- Real-time search filter by author name (no API call, filters already-fetched data)
- Favourites toggle with heart icon — managed using `useReducer`
- Favourites persist across page refreshes via `localStorage`
- Custom hook `useFetchPhotos` handles all data fetching logic
- `useCallback` on search handler, `useMemo` on filtered photo list

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
  hooks/
    useFetchPhotos.js      # Custom hook — fetches photos, returns { photos, loading, error }
  context/
    favouritesReducer.js   # Reducer for ADD_FAVOURITE / REMOVE_FAVOURITE actions
  components/
    Gallery.jsx            # Main component — search, filter, grid
    PhotoCard.jsx          # Individual photo card with heart toggle
  App.jsx
  main.jsx
  index.css
```

## Key Decisions

**Why `useReducer` for favourites?**
The favourites state has two distinct actions (add and remove). Keeping the reducer logic outside the component makes the state transitions explicit and easier to follow. With `useState` and a toggle, the logic would get buried in the handler. `useReducer` forces you to be deliberate about what changed and why.

**Why `useMemo` on `filteredPhotos`?**
Filtering runs on every render. Since we also dispatch favourites state changes frequently, we don't want to re-filter 30 photos just because someone clicked a heart. `useMemo` ensures the filter only re-runs when `photos` or `searchQuery` actually changes.

**Why `useCallback` on `handleSearchChange`?**
The handler is passed as a prop. Wrapping it in `useCallback` keeps its reference stable, so React doesn't think it changed on every render. This is especially useful if `PhotoCard` were ever wrapped in `React.memo`.
