export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const API_ENDPOINTS = {
  NOW_PLAYING: `${TMDB_BASE_URL}/movie/now_playing`,
  TRENDING: `${TMDB_BASE_URL}/trending/movie/week`,
  UPCOMING: `${TMDB_BASE_URL}/movie/upcoming`,
  SEARCH: `${TMDB_BASE_URL}/search/movie`,
  MOVIE_DETAILS: (id) => `${TMDB_BASE_URL}/movie/${id}`,
  MOVIE_CREDITS: (id) => `${TMDB_BASE_URL}/movie/${id}/credits`,
  MOVIE_RECOMMENDATIONS: (id) => `${TMDB_BASE_URL}/movie/${id}/recommendations`,
};

export const IMAGE_SIZES = {
  poster: {
    small: 'w342',
    medium: 'w500',
    large: 'w780',
  },
  backdrop: {
    medium: 'w780',
    large: 'w1280',
  }
};