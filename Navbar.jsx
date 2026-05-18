import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <h2>BlogSphere</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {user && <Link to="/create">Create</Link>}

        {user && <Link to="/dashboard">Dashboard</Link>}

        {!user ? (
          <>
            <Link to="/login">Login</Link>

            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            <span>{user.username}</span>

            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;