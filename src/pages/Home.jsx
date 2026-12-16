import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { getPopularMovies, searchMovies } from "../Services/api";
import "../css/Home.css";

const imageBaseUrl = "https://image.tmdb.org/t/p/";

function Home() {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
        setPopularMovies(popularMovies);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  useEffect(() => {
    const handleOpenSearch = () => setMobileSearchOpen(true);
    window.addEventListener("cinema24:open-mobile-search", handleOpenSearch);

    if (location.state?.openMobileSearch) {
      handleOpenSearch();
    }

    return () => {
      window.removeEventListener(
        "cinema24:open-mobile-search",
        handleOpenSearch,
      );
    };
  }, [location.state]);

  useEffect(() => {
    if (mobileSearchOpen) {
      document.getElementById("search")?.focus();
    }
  }, [mobileSearchOpen, showSearchResults]);

  const handleSearch = async (event) => {
    event.preventDefault();
    if (!searchQuery.trim() || loading) return;

    setMobileSearchOpen(false);
    setLoading(true);
    setShowSearchResults(true);
    setError(null);
    setMovies([]);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
    } catch (err) {
      console.error(err);
      setError("Failed to search movies. Please try again.");
    } finally {
      setLoading(false);
      setSearchQuery("");
    }
  };

  const featuredMovie = movies[0];
  const featuredImage = featuredMovie?.backdrop_path
    ? `${imageBaseUrl}original${featuredMovie.backdrop_path}`
    : undefined;

  return (
    <div className="home">
      {showSearchResults ? (
        <section
          className="search-results-section"
          aria-labelledby="results-title"
        >
          <form onSubmit={handleSearch} className="search-form" role="search">
            <input
              id="search"
              type="search"
              placeholder="Search movies"
              aria-label="Search movies"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button type="submit" className="search-button" disabled={loading}>
              Search
            </button>
          </form>
          <h1 id="results-title">Search results</h1>
          <button
            type="button"
            className="back-to-browse"
            onClick={() => {
              setMovies(popularMovies);
              setShowSearchResults(false);
              setError(null);
            }}
          >
            Back to Home
          </button>
          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}
          {loading ? (
            <p className="loading" role="status">
              Finding movies...
            </p>
          ) : (
            <div className="movies-grid">
              {movies.length ? (
                movies.map((movie) => (
                  <MovieCard movie={movie} key={movie.id} />
                ))
              ) : error ? null : (
                <p className="empty-results">
                  No movies found. Try another search.
                </p>
              )}
            </div>
          )}
        </section>
      ) : (
        <>
          <section
            className="hero"
            style={
              featuredImage
                ? { backgroundImage: `url("${featuredImage}")` }
                : undefined
            }
            aria-label="Featured movie"
          >
            <div className="hero-shade" />
            <form
              onSubmit={handleSearch}
              className={`search-form hero-search${mobileSearchOpen ? " is-mobile-search-open" : ""}`}
              role="search"
            >
              <input
                id="search"
                type="search"
                placeholder="Search movies"
                aria-label="Search movies"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button
                type="submit"
                className="search-button"
                disabled={loading}
              >
                Search
              </button>
              <button
                type="button"
                className="mobile-search-close"
                aria-label="Close search"
                onClick={() => setMobileSearchOpen(false)}
              >
                ×
              </button>
            </form>
            <div className="hero-content">
              <p className="eyebrow">Featured movie</p>
              <h1>{featuredMovie?.title || "Your next favorite movie"}</h1>
              {featuredMovie && (
                <p className="hero-meta">
                  Movie <span aria-hidden="true">|</span>{" "}
                  {featuredMovie.release_date?.slice(0, 4) || "New"}{" "}
                  <span className="rating">
                    <span aria-hidden="true">★</span>{" "}
                    {featuredMovie.vote_average?.toFixed(1) || "—"}
                  </span>
                </p>
              )}
              <p className="hero-description">
                {featuredMovie?.overview ||
                  "Discover the stories everyone is talking about."}
              </p>
              <div className="hero-actions">
                <a className="hero-button hero-button-primary" href="#trending">
                  <span aria-hidden="true">▶</span> Explore movies
                </a>
                <Link
                  className="hero-button hero-button-secondary"
                  to="/favorites"
                >
                  <span aria-hidden="true">＋</span> My list
                </Link>
              </div>
            </div>
            <div className="hero-pagination" aria-hidden="true">
              <span className="active" />
              <span />
              <span />
            </div>
            {loading && (
              <p className="hero-loading" role="status">
                Loading featured movies...
              </p>
            )}
          </section>

          {error && (
            <p className="error-message home-error" role="alert">
              {error}
            </p>
          )}

          <div className="home-shelves" id="collections">
            <section className="shelf" aria-labelledby="keep-exploring-title">
              <div className="shelf-heading">
                <h2 id="keep-exploring-title">Keep Exploring</h2>
                <a href="#trending" className="shelf-link">
                  View all
                </a>
              </div>
              <div className="continue-row">
                {movies.slice(0, 4).map((movie) => (
                  <Link
                    to={`/movie/${movie.id}`}
                    state={{ movie }}
                    className="continue-card"
                    key={`explore-${movie.id}`}
                  >
                    {movie.backdrop_path || movie.poster_path ? (
                      <img
                        src={`${imageBaseUrl}w780${movie.backdrop_path || movie.poster_path}`}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <div className="continue-placeholder" aria-hidden="true">
                        ▶
                      </div>
                    )}
                    <div className="continue-info">
                      <h3>{movie.title}</h3>
                      <span>{movie.release_date?.slice(0, 4) || "Movie"}</span>
                    </div>
                  </Link>
                ))}
                {!movies.length && !loading && (
                  <p className="shelf-empty">
                    Movies will appear here when available.
                  </p>
                )}
              </div>
            </section>

            <section
              className="shelf"
              id="trending"
              aria-labelledby="trending-title"
            >
              <div className="shelf-heading">
                <h2 id="trending-title">Trending Now</h2>
                <a href="#collections" className="shelf-link">
                  Browse collection
                </a>
              </div>
              {loading ? (
                <p className="shelf-empty">Loading movies...</p>
              ) : movies.length ? (
                <div className="poster-row">
                  {movies.map((movie) => (
                    <div className="poster-item" key={`trending-${movie.id}`}>
                      <MovieCard movie={movie} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="shelf-empty">No movies to show right now.</p>
              )}
            </section>
          </div>
        </>
      )}

      <footer className="site-footer">
        <div className="footer-social" aria-label="Social media">
          <a href="https://www.facebook.com/" aria-label="Facebook">
            f
          </a>
          <a href="https://www.instagram.com/" aria-label="Instagram">
            ◎
          </a>
          <a href="https://www.youtube.com/" aria-label="YouTube">
            ▶
          </a>
        </div>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#help">Help</a>
          <a href="#terms">Terms</a>
          <a href="#privacy">Privacy</a>
          <a href="mailto:hello@streampulse.example">Contact</a>
        </div>
        <p>© 2026 Cinema24</p>
      </footer>
    </div>
  );
}

export default Home;
