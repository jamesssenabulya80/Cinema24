import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function openSearch() {
    closeMenu();
    if (location.pathname !== "/") {
      navigate("/", { state: { openMobileSearch: true } });
      return;
    }

    window.dispatchEvent(new Event("cinema24:open-mobile-search"));
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand" aria-label="Cinema24 home">
        <span className="brand-mark" aria-hidden="true">▶</span>
        <span>CINEMA<span className="brand-accent">24</span></span>
      </Link>
      <nav
        className={`navbar-links${menuOpen ? " is-open" : ""}`}
        id="main-navigation"
        aria-label="Main navigation"
      >
        <Link to="/" className="nav-link nav-link-active" onClick={closeMenu}>
          Browse
        </Link>
        <a href="#collections" className="nav-link" onClick={closeMenu}>
          TV Shows
        </a>
        <a href="#trending" className="nav-link" onClick={closeMenu}>
          Movies
        </a>
        <a href="#trending" className="nav-link" onClick={closeMenu}>
          New &amp; Popular
        </a>
        <Link to="/favorites" className="nav-link" onClick={closeMenu}>
          My List
        </Link>
      </nav>
      <div className="navbar-actions">
        <button
          type="button"
          className="nav-icon"
          aria-label="Search movies"
          title="Search movies"
          onClick={openSearch}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
        </button>
        <button
          type="button"
          className="nav-menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        <span className="profile-avatar" aria-label="Guest profile">G</span>
        <span className="profile-name">Guest</span>
        <span className="profile-chevron" aria-hidden="true">⌄</span>
      </div>
    </header>
  );
}

export default NavBar;
