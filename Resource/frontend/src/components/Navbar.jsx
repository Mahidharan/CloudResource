import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Global navigation with role-aware links.
const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-brand-700 font-bold text-xl">
          Cloud Learning Portal
        </Link>

        <div className="flex items-center gap-3 text-sm md:text-base">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="text-slate-700 hover:text-brand-700">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-brand-600 text-white px-3 py-1.5 rounded-md hover:bg-brand-700"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              {user?.role === "student" && (
                <Link
                  to="/student-dashboard"
                  className="text-slate-700 hover:text-brand-700"
                >
                  Student Dashboard
                </Link>
              )}
              {user?.role === "faculty" && (
                <Link
                  to="/faculty-dashboard"
                  className="text-slate-700 hover:text-brand-700"
                >
                  Faculty Dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="bg-slate-900 text-white px-3 py-1.5 rounded-md hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
