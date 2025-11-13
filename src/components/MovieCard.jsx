import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL, IMAGE_SIZES } from '../utils/constants';

const MovieCard = ({ movie }) => {
  const posterUrl = movie.poster_path 
    ? `${IMAGE_BASE_URL}/${IMAGE_SIZES.poster.medium}${movie.poster_path}`
    : '/placeholder-poster.jpg';

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <div className="movie-poster-container">
          <img 
            src={posterUrl} 
            alt={movie.title}
            className="movie-poster"
            loading="lazy"
          />
          <div className="movie-rating">
            ⭐ {movie.vote_average?.toFixed(1)}
          </div>
        </div>
        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <p className="movie-release">{movie.release_date?.split('-')[0]}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;