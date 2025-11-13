import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ENDPOINTS, TMDB_API_KEY } from '../utils/constants';

export const useMovies = (endpoint, query = '') => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const url = query 
          ? `${endpoint}?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`
          : `${endpoint}?api_key=${TMDB_API_KEY}`;
        
        const response = await axios.get(url);
        setData(response.data.results || response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [endpoint, query]);

  return { data, loading, error };
};

export const useMovieDetails = (movieId) => {
  const [movie, setMovie] = useState(null);
  const [credits, setCredits] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!movieId) return;

      try {
        setLoading(true);
        setError(null);

        const [movieResponse, creditsResponse, recommendationsResponse] = await Promise.all([
          axios.get(`${API_ENDPOINTS.MOVIE_DETAILS(movieId)}?api_key=${TMDB_API_KEY}`),
          axios.get(`${API_ENDPOINTS.MOVIE_CREDITS(movieId)}?api_key=${TMDB_API_KEY}`),
          axios.get(`${API_ENDPOINTS.MOVIE_RECOMMENDATIONS(movieId)}?api_key=${TMDB_API_KEY}`)
        ]);

        setMovie(movieResponse.data);
        setCredits(creditsResponse.data);
        setRecommendations(recommendationsResponse.data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  return { movie, credits, recommendations, loading, error };
};
