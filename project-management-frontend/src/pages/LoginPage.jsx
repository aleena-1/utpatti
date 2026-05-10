import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/api";
import { UserContext } from "../context/UserContext";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Verifying credentials...");
    
    try {
      // res.data will now contain the user object (minus the password)
      const res = await loginUser(credentials);
      
      login(res.data);
      toast.success(`Welcome back, ${res.data.name}!`, { id: loadingToast });
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid email or password", { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative w-full max-w-md">
        {/* Glow Border Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-[2.5rem] blur opacity-25" />
        
        <div className="relative bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-white tracking-tight">Login</h1>
            <p className="mt-2 text-slate-400 text-xs tracking-widest uppercase font-bold">
              Access the Utpatti Realm
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-400 mb-2 block uppercase tracking-wider">
                Email Address
              </label>
              <input
                required
                type="email"
                placeholder="you@example.com"
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 mb-2 block uppercase tracking-wider">
                Password
              </label>
              <input
                required
                type="password"
                placeholder="••••••••"
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-brand-600 py-4 font-bold text-white text-lg shadow-lg shadow-brand-600/20 hover:bg-brand-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Enter Realm →
            </button>

            <p className="text-center text-slate-400 text-sm pt-2">
              New here?{" "}
              <Link to="/signup" className="font-bold text-brand-400 hover:text-brand-300 transition-colors">
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}