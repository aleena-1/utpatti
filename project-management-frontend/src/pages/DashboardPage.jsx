import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; // Import for navigation
import { getUsers, getTasks } from "../services/api";
import { SDLC_PHASES, PRIORITY_COLORS } from "../utils/constants";
import { UserContext } from "../context/UserContext";
import Loader from "../components/Loader";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from "recharts";

export default function DashboardPage() {
  const { user } = useContext(UserContext);
  const navigate = useNavigate(); // Initialize navigation
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTasks: 0,
    totalUsers: 0,
    myTasks: [],
    phaseCounts: [],
    productivityScore: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [usersRes, tasksRes] = await Promise.all([getUsers(), getTasks()]);
      
      const allTasks = tasksRes.data;
      const filteredMyTasks = allTasks.filter(t => t.assignedUser?._id === user?._id);

      // Prepare data for the SDLC Phase Chart
      const phaseData = SDLC_PHASES.map(phase => ({
        name: phase,
        value: allTasks.filter(t => t.status === phase).length
      })).filter(p => p.value > 0);

      // Productivity Logic: % of tasks in final stages (Deployment/Maintenance)
      const completedPhases = ["Deployment", "Maintenance"];
      const completedTasks = allTasks.filter(t => completedPhases.includes(t.status)).length;
      const score = allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0;

      setStats({
        totalTasks: allTasks.length,
        totalUsers: usersRes.data.length,
        myTasks: filteredMyTasks,
        phaseCounts: phaseData,
        productivityScore: score
      });
    } catch (err) {
      console.error("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader text="Calculating project metrics..." />;

  const COLORS = ['#6366f1', '#818cf8', '#4f46e5', '#3730a3', '#312e81', '#1e1b4b', '#4338ca'];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Hello, <span className="text-brand-500">{user?.name || 'Guest'}</span>
          </h1>
          <p className="text-slate-400 mt-1">
            Here's what's happening in <span className="font-mono text-brand-400">Utpatti</span> today.
          </p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Role Access</p>
          <p className="text-sm text-slate-300 font-medium">{user?.role}</p>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card bg-slate-900/50">
          <p className="text-slate-500 text-xs font-bold uppercase">Global Tasks</p>
          <p className="text-3xl font-bold mt-1 text-white">{stats.totalTasks}</p>
        </div>
        <div className="card border-l-4 border-brand-500 bg-slate-900/50">
          <p className="text-brand-400 text-xs font-bold uppercase">My Tasks</p>
          <p className="text-3xl font-bold mt-1 text-white">{stats.myTasks.length}</p>
        </div>
        <div className="card bg-slate-900/50">
          <p className="text-slate-500 text-xs font-bold uppercase">Team Size</p>
          <p className="text-3xl font-bold mt-1 text-white">{stats.totalUsers}</p>
        </div>
        <div className="card bg-slate-900/50">
          <p className="text-slate-500 text-xs font-bold uppercase">Overall Progress</p>
          <p className="text-3xl font-bold mt-1 text-green-500">
            {stats.productivityScore}%
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 card bg-slate-900/50 border-slate-800 flex flex-col">
          <h2 className="text-lg font-semibold mb-6 text-white">SDLC Phase Distribution</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.phaseCounts}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.phaseCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#f1f5f9' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* My Tasks Side Panel */}
        <div className="card bg-slate-900/50 border-slate-800 flex flex-col max-h-[450px]">
          <h2 className="text-lg font-semibold mb-4 text-brand-400">Personal Backlog</h2>
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {stats.myTasks.length === 0 ? (
              <div className="text-center py-10 text-slate-500">
                <p className="text-2xl mb-2">🎉</p>
                <p className="text-sm">You're all caught up!</p>
              </div>
            ) : (
              stats.myTasks.map(task => (
                <div key={task._id} className="p-4 bg-slate-800/40 border border-slate-800 rounded-lg group hover:border-brand-500/30 transition-all">
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="text-sm font-medium text-slate-200 leading-tight">{task.title}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap ${PRIORITY_COLORS[task.priority]}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-slate-500 font-mono uppercase tracking-tighter">
                      {task.status}
                    </span>
                    {/* FIXED: Connected Navigate to Button */}
                    <button 
                      onClick={() => navigate('/tasks')}
                      className="text-[10px] text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity font-bold"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}