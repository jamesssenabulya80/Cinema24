import { Link } from "react-router-dom";
import "../css/MovieCard.css";

function MovieCard({ movie }) {
  function onLike(event) {
    event.preventDefault();
    event.stopPropagation();
    alert("clicked");
  }

  return (
    <Link
      to={`/movie/${movie.id}`}
      state={{ movie }}
      className="movie-card"
      aria-label={`View details for ${movie.title}`}
    >
      <div className="movie-poster">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          ></img>
        ) : (
          <div className="movie-poster-placeholder" role="img" aria-label={`${movie.title} poster unavailable`}>
            <span aria-hidden="true">▶</span>
          </div>
        )}
        <div className="movie-overlay">
          <button
            type="button"
            className="favorite-btn"
            onClick={onLike}
            aria-label={`Add ${movie.title} to favorites`}
          >
            🤍
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3> {movie.title} </h3>
        <p>{movie.release_date} </p>
      </div>
    </Link>
  );
}

export default MovieCard;
