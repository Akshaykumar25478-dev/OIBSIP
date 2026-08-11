import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLoggedIn(false);
    setUser(null);
    setMenuOpen(false);

    toast.success("Logged out successfully 👋");

    navigate("/");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link
        to="/"
        className="logo"
        onClick={closeMenu}
      >
        🍕 PizzaHub
      </Link>

      {/* DESKTOP NAVIGATION */}
      <div className="nav-links">

        <Link to="/" onClick={closeMenu}>
          Home
        </Link>

        <Link to="/cart" onClick={closeMenu}>
          🛒 Cart
        </Link>

        {isLoggedIn && (
          <Link to="/my-orders" onClick={closeMenu}>
            📦 My Orders
          </Link>
        )}

        {isLoggedIn && user?.role === "admin" && (
          <Link to="/admin" onClick={closeMenu}>
            👨‍💼 Admin
          </Link>
        )}

        {!isLoggedIn ? (
          <>
            <Link to="/login" onClick={closeMenu}>
              Login
            </Link>

            <Link
              to="/register"
              className="register-link"
              onClick={closeMenu}
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="user-name">
              👋 {user?.name || "User"}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="mobile-menu">

          <Link to="/" onClick={closeMenu}>
            🏠 Home
          </Link>

          <Link to="/cart" onClick={closeMenu}>
            🛒 Cart
          </Link>

          {isLoggedIn && (
            <Link to="/my-orders" onClick={closeMenu}>
              📦 My Orders
            </Link>
          )}

          {isLoggedIn && user?.role === "admin" && (
            <Link to="/admin" onClick={closeMenu}>
              👨‍💼 Admin Dashboard
            </Link>
          )}

          {!isLoggedIn ? (
            <>
              <Link to="/login" onClick={closeMenu}>
                🔐 Login
              </Link>

              <Link
                to="/register"
                className="mobile-register"
                onClick={closeMenu}
              >
                📝 Register
              </Link>
            </>
          ) : (
            <>
              <div className="mobile-user">
                👋 {user?.name || "User"}
              </div>

              <button
                className="mobile-logout"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </>
          )}

        </div>
      )}

    </nav>
  );
}

export default Navbar;