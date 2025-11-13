import React from 'react';
import { useMovies } from '../hooks/useMovies';
import { API_ENDPOINTS } from '../utils/constants';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const { data: nowPlaying, loading: loadingNowPlaying } = useMovies(API_ENDPOINTS.NOW_PLAYING);
  const { data: trending, loading: loadingTrending } = useMovies(API_ENDPOINTS.TRENDING);
  const { data: upcoming, loading: loadingUpcoming } = useMovies(API_ENDPOINTS.UPCOMING);

  const isLoading = loadingNowPlaying || loadingTrending || loadingUpcoming;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="home-page">
      <section className="movies-section">
        <h2 className="section-title">Now Playing</h2>
        <div className="movies-grid">
          {nowPlaying?.slice(0, 10).map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="movies-section">
        <h2 className="section-title">Trending This Week</h2>
        <div className="movies-grid">
          {trending?.slice(0, 10).map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section className="movies-section">
        <h2 className="section-title">Upcoming Movies</h2>
        <div className="movies-grid">
          {upcoming?.slice(0, 10).map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;