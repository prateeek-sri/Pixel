/**
 * Reducer for managing favorite photos
 * Handles toggling individual favorites and initializing from localStorage
 */
export const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_INITIAL':
      // Initialize state from localStorage
      return action.payload || [];
      
    case 'TOGGLE_FAVORITE': {
      const photoId = action.payload;
      const isExist = state.includes(photoId);
      
      let newState;
      if (isExist) {
        // Remove from favorites if already present
        newState = state.filter(id => id !== photoId);
      } else {
        // Add to favorites
        newState = [...state, photoId];
      }
      
      // Update localStorage whenever favorites change
      localStorage.setItem('favorites', JSON.stringify(newState));
      return newState;
    }
    
    default:
      return state;
  }
};
