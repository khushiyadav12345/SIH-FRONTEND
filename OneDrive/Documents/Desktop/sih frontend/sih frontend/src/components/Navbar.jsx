import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const role = user?.role;

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand text-primary" to="/">Capacity Connect</Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav" aria-label="Toggle menu">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><NavLink className="nav-link" to="/announcements">Announcements</NavLink></li>
            {user && <li className="nav-item"><NavLink className="nav-link" to="/courses">Courses</NavLink></li>}
            {role === "trainee" && <li className="nav-item"><NavLink className="nav-link" to="/my-courses">My courses</NavLink></li>}
            {role === "trainer" && <li className="nav-item"><NavLink className="nav-link" to="/trainer">Trainer panel</NavLink></li>}
            {role === "admin" && <li className="nav-item"><NavLink className="nav-link" to="/admin">Admin panel</NavLink></li>}
            {user && <li className="nav-item"><NavLink className="nav-link" to="/feedback">Feedback</NavLink></li>}
          </ul>
          <ul className="navbar-nav align-items-lg-center gap-lg-2">
            {user ? (
              <>
                <li className="nav-item"><NavLink className="nav-link" to="/profile">{user.email} ({role})</NavLink></li>
                <li className="nav-item">
                  <button className="btn btn-outline-primary btn-sm" onClick={() => { logout(); nav("/login"); }}>Sign out</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item"><NavLink className="nav-link" to="/login">Sign in</NavLink></li>
                <li className="nav-item"><Link className="btn btn-primary btn-sm" to="/register">Sign up</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
