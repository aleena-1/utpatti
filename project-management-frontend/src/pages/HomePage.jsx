import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function HomePage() {
  const { user } = useContext(UserContext);

  return (
    <div className="space-y-16 py-10">
      <div className="card bg-slate-900 border-slate-800 p-10 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl relative z-10">
          <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
            Utpatti <span className="text-brand-500 font-black tracking-tighter">Fellowship</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed mb-10">
            A high-performance Project Management utility. Track Software Development Life Cycle (SDLC) 
            phases with precision and maintain a transparent team history.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to={user ? "/dashboard" : "/signup"} className="btn-primary px-10 py-4 text-lg font-bold rounded-2xl shadow-xl shadow-brand-600/20">
              {user ? "View Dashboard" : "Get Started"}
            </Link>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { t: 'SDLC Tracking', d: 'Monitor tasks from Analysis to Deployment.' },
          { t: 'Role Privacy', d: 'Secure management views reserved for leads.' },
          { t: 'Audit Trail', d: 'Immutable history logs for every state change.' }
        ].map((f, i) => (
          <div key={i} className="card bg-slate-900 border-slate-800 hover:border-brand-500/50 transition-all">
            <h3 className="text-white font-bold text-lg mb-2">{f.t}</h3>
            <p className="text-slate-500 text-sm">{f.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}