import { useState, useReducer, useEffect, useMemo, useCallback } from 'react';
import { useFetchPhotos } from './hooks/useFetchPhotos';
import { favoritesReducer } from './reducers/favoritesReducer';
import PhotoCard from './components/PhotoCard';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const { photos, loading, error } = useFetchPhotos();
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      dispatch({ type: 'SET_INITIAL', payload: JSON.parse(savedFavorites) });
    }
  }, []);

  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) return photos;
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [photos, searchQuery]);

  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const toggleFavorite = (id) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: id });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-slate-200">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rotate-45" />
            </div>
            <h1 className="text-xl font-bold tracking-tight uppercase">Pixel</h1>
          </div>
          
          <div className="relative w-full max-w-sm">
            <input
              type="text"
              placeholder="Search by author..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-slate-900/5 focus:border-slate-400 transition-all placeholder:text-slate-400 text-sm"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-t-slate-900 rounded-full animate-spin"></div>
            </div>
            <p className="mt-6 text-slate-500 font-medium animate-pulse uppercase tracking-widest text-xs">Loading Gallery</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="max-w-md w-full text-center p-8 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <h3 className="text-lg font-bold">Network Error</h3>
              <p className="text-slate-500 text-sm mt-2 mb-6">{error}</p>
              <button onClick={() => window.location.reload()} className="px-6 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors">Try Again</button>
            </div>
          </div>
        )}

        {/* Gallery Grid */}
        {!loading && !error && (
          <div className="space-y-8">
            <div className="flex items-end justify-between border-b border-slate-200 pb-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">
                Featured Works {searchQuery && `— Result for "${searchQuery}"`}
              </h2>
              <span className="text-xs font-medium text-slate-400">{filteredPhotos.length} Items</span>
            </div>

            {filteredPhotos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredPhotos.map((photo) => (
                  <PhotoCard
                    key={photo.id}
                    photo={photo}
                    isFavorite={favorites.includes(photo.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400">No matches found for your search.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-slate-900 font-bold hover:text-slate-600 transition-colors underline underline-offset-4"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs tracking-widest uppercase">© 2026 Studio Pixel</p>
          <div className="flex gap-8">
             <span className="text-xs font-bold uppercase tracking-tighter cursor-not-allowed text-slate-300">Instagram</span>
             <span className="text-xs font-bold uppercase tracking-tighter cursor-not-allowed text-slate-300">Archive</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;