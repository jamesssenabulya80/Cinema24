import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getMovieDetails } from "../Services/api";
import "../css/MovieDetails.css";

const imageBaseUrl = "https://image.tmdb.org/t/p/";

function MovieDetails() {
  const { movieId } = useParams();
  const location = useLocation();
  const selectedMovie = location.state?.movie;
  const movieFromLocation =
    String(selectedMovie?.id) === movieId ? selectedMovie : null;
  const [request, setRequest] = useState({
    movieId: null,
    movie: null,
    error: null,
  });
  const hasRequestForMovie = request.movieId === movieId;
  const movie = movieFromLocation || (hasRequestForMovie ? request.movie : null);
  const error =
    !movieFromLocation && hasRequestForMovie ? request.error : null;
  const loading = !movie && !error;

  useEffect(() => {
    let isCurrent = true;

    getMovieDetails(movieId)
      .then((details) => {
        if (isCurrent) {
          setRequest({ movieId, movie: details, error: null });
        }
      })
      .catch((requestError) => {
        if (isCurrent) {
          console.error(requestError);
          setRequest({
            movieId,
            movie: null,
            error: "Unable to load this movie. Please try again.",
          });
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [movieFromLocation, movieId]);

  const backdropPath = movie?.backdrop_path || movie?.poster_path;
  const backdropImage = backdropPath
    ? `${imageBaseUrl}original${backdropPath}`
    : undefined;
  const releaseDate = movie?.release_date || "Release date unavailable";
  const rating = Number.isFinite(movie?.vote_average)
    ? movie.vote_average.toFixed(1)
    : "—";
  const videos = hasRequestForMovie ? request.movie?.videos?.results || [] : [];
  const trailer =
    videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official,
    ) ||
    videos.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    ) ||
    videos.find(
      (video) => video.site === "YouTube" && video.type === "Teaser",
    );
  const trailerLoading = !hasRequestForMovie;

  return (
    <div className="movie-details">
      {loading && (
        <p className="movie-details-status" role="status">
          Loading movie details...
        </p>
      )}
      {error && (
        <div className="movie-details-status" role="alert">
          <p>{error}</p>
          <Link to="/">Back to Browse</Link>
        </div>
      )}
      {movie && (
        <>
          <section
            className="movie-details-hero"
            style={
              backdropImage
                ? { backgroundImage: `url("${backdropImage}")` }
                : undefined
            }
            aria-label={`${movie.title} featured image`}
          >
            <div className="movie-details-shade" />
            <div className="movie-details-hero-content">
              <Link to="/" className="movie-details-back">
                <span aria-hidden="true">←</span> Back to Browse
              </Link>
              <p className="movie-details-eyebrow">Movie details</p>
              <h1>{movie.title}</h1>
              <div className="movie-details-hero-meta">
                <span>{releaseDate}</span>
                <span className="movie-details-rating">
                  <span aria-hidden="true">★</span> {rating} / 10
                </span>
              </div>
              {trailer ? (
                <a
                  className="movie-trailer-button"
                  href={`https://www.youtube.com/watch?v=${encodeURIComponent(trailer.key)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${movie.title} trailer on YouTube`}
                >
                  <span aria-hidden="true">▶</span>
                  Play trailer
                </a>
              ) : (
                <button
                  type="button"
                  className="movie-trailer-button"
                  disabled
                >
                  <span aria-hidden="true">▶</span>
                  {trailerLoading ? "Finding trailer..." : "Trailer unavailable"}
                </button>
              )}
            </div>
          </section>
          <section className="movie-details-content">
            <div className="movie-details-facts">
              <div>
                <span className="movie-details-label">Release date</span>
                <p>{releaseDate}</p>
              </div>
              <div>
                <span className="movie-details-label">Audience rating</span>
                <p className="movie-details-rating">
                  <span aria-hidden="true">★</span> {rating} / 10
                </p>
              </div>
            </div>
            <div className="movie-details-overview">
              <h2>Overview</h2>
              <p>{movie.overview || "No overview is available for this movie."}</p>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default MovieDetails;
