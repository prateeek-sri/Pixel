import { useState, useEffect } from 'react';

/**
 * Custom hook to fetch photos from Picsum API
 * Returns photos array, loading state, and error message
 */
export const useFetchPhotos = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://picsum.photos/v2/list?limit=30');
        
        if (!response.ok) {
          throw new Error('Failed to fetch photos');
        }
        
        const data = await response.json();
        console.log(data)
        setPhotos(data);
        setError(null);
      } catch (err) {
        setError(err.message || 'An error occurred while fetching photos');
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  return { photos, loading, error };
};
