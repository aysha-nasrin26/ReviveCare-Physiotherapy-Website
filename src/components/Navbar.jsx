
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Leaf, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Leaf size={23} />
          </span>
          <span>
            <strong>ReviveCare</strong>
            <small>PHYSIOTHERAPY & REHABILITATION</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            About Us
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact Us
          </NavLink>

          <Link
            to="/contact"
            className="nav-appointment"
            onClick={closeMenu}
          >
            Book Appointment <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
