/**
 * Favourites Reducer
 *
 * Actions:
 *   TOGGLE_FAVOURITE – adds the photo id if it doesn't exist, removes it if it does
 *   LOAD_FROM_STORAGE – hydrates reducer state from localStorage on first render
 */

export const ACTIONS = {
  TOGGLE_FAVOURITE: 'TOGGLE_FAVOURITE',
  LOAD_FROM_STORAGE: 'LOAD_FROM_STORAGE',
}

export const STORAGE_KEY = 'framelight_favourites'

export function favouritesReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOAD_FROM_STORAGE: {
      return action.payload // array of photo ids
    }

    case ACTIONS.TOGGLE_FAVOURITE: {
      const id = action.payload
      const alreadySaved = state.includes(id)
      const next = alreadySaved
        ? state.filter((savedId) => savedId !== id) // remove
        : [...state, id]                            // add

      // persist every update to localStorage immediately
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // localStorage may be unavailable in some environments – fail silently
      }

      return next
    }

    default:
      return state
  }
}
