import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="nav">
      
      {/* LOGO */}
      <h2>
        <Link 
          to="/" 
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          CODEXA
        </Link>
      </h2>

      {/* DESKTOP MENU */}
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/roadmaps">Roadmaps</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/companies">Companies</Link>
        <Link to="/live">Live</Link>
        <Link to="/earn">Earn</Link>
        <Link to="/connect">Connect</Link>
      </div>

      {/* HAMBURGER */}
      <div className="menu" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/home" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/roadmaps" onClick={() => setMenuOpen(false)}>Roadmaps</Link>
          <Link to="/packages" onClick={() => setMenuOpen(false)}>Packages</Link>
          <Link to="/companies" onClick={() => setMenuOpen(false)}>Companies</Link>
          <Link to="/live" onClick={() => setMenuOpen(false)}>Live</Link>
          <Link to="/earn" onClick={() => setMenuOpen(false)}>Earn</Link>
          <Link to="/connect" onClick={() => setMenuOpen(false)}>Connect</Link>
        </div>
      )}
      
    </nav>
  );
}

export default Navbar;
