import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{ backgroundColor: "#4B0082" }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          📝 To-Do WebApp
        </Link>
        <div className="ms-auto">
          {user ? (
            <>
              <span className="text-light me-3">Hello, {user.email}</span>
              <button onClick={logout} className="btn btn-outline-light btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              {location.pathname !== "/login" && (
                <Link to="/login" className="btn btn-outline-light me-2">
                  Login
                </Link>
              )}
              {location.pathname !== "/register" && (
                <Link to="/register" className="btn btn-warning">
                  Register
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
