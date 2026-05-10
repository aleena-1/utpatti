import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUser } from "../services/api";
import toast from "react-hot-toast";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Developer" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading("Creating your account...");
    try {
      await createUser(form);
      toast.success("Welcome to the Realm! Please login.", { id: loadingToast });
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed", { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-[2.5rem] blur opacity-25" />
        
        <div className="relative bg-slate-900 border border-slate-800 shadow-2xl rounded-[2.5rem] p-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-white tracking-tight">Register</h1>
            <p className="mt-2 text-slate-400 text-xs tracking-widest uppercase font-bold">Join the Utpatti Realm</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-300 mb-2 block uppercase tracking-wider">Full Name</label>
              <input
                required
                type="text"
                placeholder="Leena Adhimulam"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 mb-2 block uppercase tracking-wider">Email Address</label>
              <input
                required
                type="email"
                placeholder="leenashhree@gmail.com"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 mb-2 block uppercase tracking-wider">Password</label>
              <input
                required
                type="password"
                placeholder="••••••••"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 mb-2 block uppercase tracking-wider">Role</label>
              <select
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-brand-500 cursor-pointer appearance-none"
              >
                <option value="Developer" className="bg-slate-900 text-white">Developer</option>
                <option value="Designer" className="bg-slate-900 text-white">Designer</option>
                <option value="Tester" className="bg-slate-900 text-white">Tester</option>
                <option value="Analyst" className="bg-slate-900 text-white">Analyst</option>
              </select>
              <p className="text-[10px] text-slate-500 mt-2 italic">*Manager accounts are assigned by the organization.</p>
            </div>

            <button type="submit" className="w-full rounded-2xl bg-brand-600 py-4 font-bold text-white text-lg shadow-lg hover:bg-brand-500 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Join Realm ✨
            </button>

            <p className="text-center text-slate-400 text-sm pt-2">
              Already a member? <Link to="/login" className="font-bold text-brand-400 hover:text-brand-300">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}