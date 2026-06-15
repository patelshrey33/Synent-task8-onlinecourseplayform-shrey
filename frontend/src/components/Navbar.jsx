import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 40px",
        background: "#111827",
        color: "white",
      }}
    >
      <h2>🎓 CourseHub</h2>

      <div>
        <Link to="/" style={{ marginRight: "16px", color: "#cbd5e1" }}>
          Home
        </Link>

        <Link to="/courses" style={{ marginRight: "16px", color: "#cbd5e1" }}>
          Courses
        </Link>

        {!user && (
          <>
            <Link to="/login" style={{ marginRight: "16px", color: "#cbd5e1" }}>
              Login
            </Link>

            <Link to="/register" style={{ marginRight: "16px", color: "#cbd5e1" }}>
              Register
            </Link>
          </>
        )}

        {user && (
          <>
            <Link to="/dashboard" style={{ marginRight: "16px", color: "#cbd5e1" }}>
              Dashboard
            </Link>

            {user.user?.role === "admin" && (
              <Link to="/admin" style={{ marginRight: "16px", color: "#cbd5e1" }}>
                Admin
              </Link>
            )}

            <Link to="/profile" style={{ marginRight: "12px", color: "#cbd5e1" }}>
              Profile
            </Link>

            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;