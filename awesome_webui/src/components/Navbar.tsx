import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Volume2 } from 'lucide-react';
import '../styles/Navbar.css';

interface NavbarProps {
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated, setIsAuthenticated }) => {
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <Volume2 size={28} />
          <span>SpeechAI</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/text-to-speech" className="nav-link">
            Create
          </Link>
          <Link to="/voices" className="nav-link">
            Voices
          </Link>
          <Link to="/pricing" className="nav-link">
            Pricing
          </Link>
          <a href="#docs" className="nav-link">
            Docs
          </a>
        </div>

        {/* Auth Buttons */}
        <div className="navbar-auth">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <button
                className="auth-btn logout"
                onClick={() => setIsAuthenticated(false)}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="auth-btn login"
                onClick={() => setIsAuthenticated(true)}
              >
                Login
              </button>
              <button
                className="auth-btn signup"
                onClick={() => setIsAuthenticated(true)}
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-nav-link">
            Home
          </Link>
          <Link to="/text-to-speech" className="mobile-nav-link">
            Create
          </Link>
          <Link to="/voices" className="mobile-nav-link">
            Voices
          </Link>
          <Link to="/pricing" className="mobile-nav-link">
            Pricing
          </Link>
          <a href="#docs" className="mobile-nav-link">
            Docs
          </a>
          <div className="mobile-auth">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="mobile-nav-link">
                  Dashboard
                </Link>
                <button
                  className="auth-btn logout"
                  onClick={() => setIsAuthenticated(false)}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  className="auth-btn login"
                  onClick={() => setIsAuthenticated(true)}
                >
                  Login
                </button>
                <button
                  className="auth-btn signup"
                  onClick={() => setIsAuthenticated(true)}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
