import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMovieDetails } from '../hooks/useMovies';
import { IMAGE_BASE_URL, IMAGE_SIZES } from '../utils/constants';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';

const MovieDetails = () => {
  const { id } = useParams();
  const { movie, credits, recommendations, loading, error } = useMovieDetails(id);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !movie) {
    return (
      <div className="error-message">
        <p>Error loading movie details: {error}</p>
        <Link to="/" className="back-link">← Back to Home</Link>
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path 
    ? `${IMAGE_BASE_URL}/${IMAGE_SIZES.backdrop.large}${movie.backdrop_path}`
    : null;

  const director = credits?.crew?.find(person => person.job === 'Director');
  const topCast = credits?.cast?.slice(0, 6) || [];

  return (
    <div className="movie-details-page">
      {/* Backdrop */}
      {backdropUrl && (
        <div 
          className="movie-backdrop"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        />
      )}

      <Link to="/" className="back-link">← Back to Home</Link>

      {/* Movie Header */}
      <div className="movie-header">
        <div className="movie-poster-large">
          <img 
            src={`${IMAGE_BASE_URL}/${IMAGE_SIZES.poster.large}${movie.poster_path}`}
            alt={movie.title}
          />
        </div>
        
        <div className="movie-header-info">
          <h1 className="movie-title-large">{movie.title}</h1>
          <div className="movie-meta">
            <span className="movie-year">{movie.release_date?.split('-')[0]}</span>
            <span className="movie-runtime">{movie.runtime} min</span>
            <span className="movie-rating">⭐ {movie.vote_average?.toFixed(1)}</span>
          </div>
          
          <div className="movie-genres">
            {movie.genres?.map(genre => (
              <span key={genre.id} className="genre-tag">{genre.name}</span>
            ))}
          </div>

          <p className="movie-overview">{movie.overview}</p>

          {director && (
            <div className="movie-director">
              <strong>Director:</strong> {director.name}
            </div>
          )}
        </div>
      </div>

      {/* Cast Section */}
      {topCast.length > 0 && (
        <section className="cast-section">
          <h2 className="section-title">Top Cast</h2>
          <div className="cast-grid">
            {topCast.map(actor => (
              <div key={actor.id} className="cast-member">
                <div className="cast-photo">
                  {actor.profile_path ? (
                    <img 
                      src={`${IMAGE_BASE_URL}/w185${actor.profile_path}`}
                      alt={actor.name}
                    />
                  ) : (
                    <div className="cast-placeholder">🎭</div>
                  )}
                </div>
                <div className="cast-info">
                  <p className="cast-name">{actor.name}</p>
                  <p className="cast-character">{actor.character}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="recommendations-section">
          <h2 className="section-title">Recommended Movies</h2>
          <div className="movies-grid">
            {recommendations.slice(0, 8).map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {/* TMDB Attribution */}
      <div className="tmdb-attribution">
        <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
      </div>
    </div>
  );
};

export default MovieDetails;