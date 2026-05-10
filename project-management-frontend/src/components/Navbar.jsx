import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center font-bold text-white">U</div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white leading-none">Utpatti</p>
              <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">Project Management</p>
            </div>
          </Link>

          <div className="flex items-center gap-1">
            <Link to="/" className={`px-3 py-2 rounded-lg text-sm font-medium ${pathname === "/" ? "bg-brand-600/10 text-brand-400" : "text-slate-400"}`}>Home</Link>
            
            {user && (
              <>
                <Link to="/dashboard" className={`px-3 py-2 rounded-lg text-sm font-medium ${pathname === "/dashboard" ? "bg-brand-600/10 text-brand-400" : "text-slate-400"}`}>Dashboard</Link>
                <Link to="/tasks" className={`px-3 py-2 rounded-lg text-sm font-medium ${pathname === "/tasks" ? "bg-brand-600/10 text-brand-400" : "text-slate-400"}`}>Tasks</Link>
                {user.role === "Manager" && (
                  <Link to="/users" className={`px-3 py-2 rounded-lg text-sm font-medium ${pathname === "/users" ? "bg-brand-600/10 text-brand-400" : "text-slate-400"}`}>Users</Link>
                )}
              </>
            )}

            <div className="w-px h-6 bg-slate-800 mx-2" />

            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                  <p className="text-[10px] text-brand-500 font-bold uppercase leading-none">{user.role}</p>
                  <p className="text-xs text-white mt-1">{user.name}</p>
                </div>
                <button onClick={handleLogout} className="px-3 py-1.5 bg-red-600/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-bold">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary py-1.5 px-4 text-xs font-bold">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}