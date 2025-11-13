import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';

const Navbar = () => {
  const navigate = useNavigate();
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const handleSearch = (query) => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setShowMobileSearch(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="tmdb-logo">
            <span className="tmdb-text">TMDB</span>
            <span className="movie-text">Movies</span>
          </div>
        </Link>

        {/* Desktop Search */}
        <div className="navbar-search-desktop">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Mobile Search Toggle */}
        <button 
          className="mobile-search-toggle"
          onClick={() => setShowMobileSearch(!showMobileSearch)}
        >
          🔍
        </button>

        {/* Mobile Search */}
        {showMobileSearch && (
          <div className="navbar-search-mobile">
            <SearchBar onSearch={handleSearch} />
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;