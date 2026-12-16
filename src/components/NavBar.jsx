import { Link } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand" aria-label="StreamPulse home">
        <span className="brand-mark" aria-hidden="true">▶</span>
        <span>STREAM<span className="brand-accent">PULSE</span></span>
      </Link>
      <nav className="navbar-links" aria-label="Main navigation">
        <Link to="/" className="nav-link nav-link-active">Browse</Link>
        <a href="#collections" className="nav-link">TV Shows</a>
        <a href="#trending" className="nav-link">Movies</a>
        <a href="#trending" className="nav-link">New &amp; Popular</a>
        <Link to="/favorites" className="nav-link">My List</Link>
      </nav>
      <div className="navbar-actions">
        <a href="#search" className="nav-icon" aria-label="Search movies" title="Search movies">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
        </a>
        <span className="profile-avatar" aria-label="Guest profile">G</span>
        <span className="profile-name">Guest</span>
        <span className="profile-chevron" aria-hidden="true">⌄</span>
      </div>
    </header>
  );
}

export default NavBar;
