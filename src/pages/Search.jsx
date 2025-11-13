import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import { API_ENDPOINTS } from '../utils/constants';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const { data: searchResults, loading, error } = useMovies(API_ENDPOINTS.SEARCH, query);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="error-message">
        <p>Error loading search results: {error}</p>
      </div>
    );
  }

  return (
    <div className="search-page">
      <h1 className="page-title">
        Search Results for "{query}"
      </h1>
      
      {searchResults?.length > 0 ? (
        <div className="movies-grid">
          {searchResults.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No movies found for "{query}"</p>
          <p>Try searching for something else.</p>
        </div>
      )}
    </div>
  );
};

export default Search;