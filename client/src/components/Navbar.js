import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/about", label: "About" },
    { to: "/faq", label: "FAQ" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav className={`navbar-custom ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            ⚡ gigconnectHub
          </Link>

          {/* Desktop Links */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="nav-auth">
            <Link to="/login" className="btn-login">Login</Link>
            <Link to="/signup" className="btn-signup">Get Started</Link>
          </div>

          {/* Hamburger */}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={menuOpen ? "bar open" : "bar"}></span>
            <span className={menuOpen ? "bar open" : "bar"}></span>
            <span className={menuOpen ? "bar open" : "bar"}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-link ${location.pathname === link.to ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mobile-auth">
              <Link to="/login" className="btn-login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/signup" className="btn-signup" onClick={() => setMenuOpen(false)}>Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      <style>{`
        .navbar-custom {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(10, 10, 20, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(99, 102, 241, 0.1);
          transition: all 0.3s ease;
          font-family: 'Segoe UI', sans-serif;
        }
        .navbar-custom.scrolled {
          background: rgba(10, 10, 20, 0.97);
          border-bottom-color: rgba(99, 102, 241, 0.25);
          box-shadow: 0 4px 24px rgba(0,0,0,0.4);
        }
        .nav-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          height: 64px;
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-logo {
          font-size: 1.25rem;
          font-weight: 800;
          background: linear-gradient(135deg, #6366f1, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          flex: 1;
          justify-content: center;
        }
        .nav-link {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 8px;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #e2e8f0;
          background: rgba(99, 102, 241, 0.1);
        }
        .nav-link.active {
          color: #818cf8;
          background: rgba(99, 102, 241, 0.12);
        }
        .nav-auth {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }
        .btn-login {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 7px 16px;
          border-radius: 8px;
          transition: all 0.2s;
          border: 1px solid rgba(99,102,241,0.2);
        }
        .btn-login:hover {
          color: #e2e8f0;
          border-color: rgba(99,102,241,0.5);
          background: rgba(99,102,241,0.08);
        }
        .btn-signup {
          background: linear-gradient(135deg, #6366f1, #06b6d4);
          color: white;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          padding: 7px 18px;
          border-radius: 8px;
          transition: opacity 0.2s;
          white-space: nowrap;
        }
        .btn-signup:hover { opacity: 0.85; color: white; }

        /* Hamburger */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          margin-left: auto;
        }
        .bar {
          display: block;
          width: 22px;
          height: 2px;
          background: #94a3b8;
          border-radius: 2px;
          transition: all 0.3s;
        }

        /* Mobile Menu */
        .mobile-menu {
          display: flex;
          flex-direction: column;
          padding: 1rem 2rem 1.5rem;
          border-top: 1px solid rgba(99,102,241,0.1);
          gap: 0.25rem;
        }
        .mobile-link {
          color: #94a3b8;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 500;
          padding: 10px 12px;
          border-radius: 8px;
          transition: all 0.2s;
        }
        .mobile-link:hover, .mobile-link.active {
          color: #818cf8;
          background: rgba(99,102,241,0.1);
        }
        .mobile-auth {
          display: flex;
          gap: 0.75rem;
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .mobile-auth .btn-login,
        .mobile-auth .btn-signup {
          flex: 1;
          text-align: center;
        }

        @media (max-width: 768px) {
          .nav-links, .nav-auth { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
