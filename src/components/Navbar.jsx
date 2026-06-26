import { Link } from "react-router-dom";

function Navbar({ onMenuClick }) {
  return (
    <nav className="navbar">

      <button
        className="menu-btn"
        onClick={onMenuClick}
      >
        ☰
      </button>

      <Link to="/" className="navbar-brand">
        AK STORE
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
      </div>

    </nav>
  );
}

export default Navbar;