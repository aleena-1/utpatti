import { useEffect, useState } from "react";
import { getTaskHistory } from "../services/api";

export default function TaskHistoryModal({ taskId, taskTitle, onClose }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await getTaskHistory(taskId);
        setHistory(res.data.history || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [taskId]);

  const formatDate = (ts) => {
    const d = new Date(ts);
    return d.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const actionIcon = (action) => {
    if (action.includes("Created")) return "✦";
    if (action.includes("Phase") || action.includes("Status")) return "⟶";
    if (action.includes("Assign")) return "👤";
    if (action.includes("Title")) return "✎";
    if (action.includes("Priority")) return "⚑";
    if (action.includes("Due")) return "📅";
    return "•";
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg max-h-[80vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-slate-800">
          <div>
            <p className="text-xs text-brand-400 font-medium uppercase tracking-widest mb-1">
              Task History
            </p>
            <h2 className="text-lg font-semibold text-white">{taskTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors text-xl leading-none mt-0.5"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6">
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <div className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : history.length === 0 ? (
            <p className="text-slate-500 text-center py-10 text-sm">
              No history found for this task.
            </p>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-800" />
              <div className="space-y-4">
                {history.map((entry, idx) => (
                  <div key={idx} className="flex gap-4 relative">
                    {/* Dot */}
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0 z-10 text-xs">
                      {actionIcon(entry.action)}
                    </div>
                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <p className="text-sm font-medium text-slate-200">
                        {entry.action}
                      </p>
                      {(entry.oldValue || entry.newValue) && (
                        <div className="flex items-center gap-2 mt-1 text-xs">
                          {entry.oldValue && entry.oldValue !== "null" && (
                            <span className="text-red-400 line-through">
                              {entry.oldValue}
                            </span>
                          )}
                          {entry.oldValue && entry.oldValue !== "null" && entry.newValue && (
                            <span className="text-slate-600">→</span>
                          )}
                          {entry.newValue && entry.newValue !== "null" && (
                            <span className="text-green-400">{entry.newValue}</span>
                          )}
                        </div>
                      )}
                      <p className="text-xs text-slate-500 mt-1 font-mono">
                        {formatDate(entry.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800">
          <button onClick={onClose} className="btn-secondary w-full">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}