
export const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_INITIAL':
      return action.payload || [];
      
    case 'TOGGLE_FAVORITE': {
      const photoId = action.payload;
      const isExist = state.includes(photoId);
      
      let newState;
      if (isExist) {
        newState = state.filter(id => id !== photoId);
      } else {
        newState = [...state, photoId];
      }
      
      localStorage.setItem('favorites', JSON.stringify(newState));
      return newState;
    }
    
    default:
      return state;
  }
};
