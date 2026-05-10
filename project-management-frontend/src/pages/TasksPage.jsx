import { useEffect, useState } from "react";
import TaskFormModal from "../components/TaskFormModal";
import TaskHistoryModal from "../components/TaskHistoryModal";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
  getUsers,
} from "../services/api";

import {
  SDLC_PHASES,
  PHASE_HEADER_COLORS,
  PRIORITY_COLORS,
} from "../utils/constants";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [historyTask, setHistoryTask] = useState(null);

  const fetchData = async () => {
    const tasksRes = await getTasks();
    const usersRes = await getUsers();

    setTasks(tasksRes.data);
    setUsers(usersRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (form) => {
    if (editingTask) {
      await updateTask(editingTask._id, form);
    } else {
      await createTask(form);
    }

    await fetchData();
    setShowModal(false);
    setEditingTask(null);
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this task?")) {
      await deleteTask(id);
      await fetchData();
    }
  };

  const handleMovePhase = async (taskId, status) => {
    await updateTaskStatus(taskId, status);
    await fetchData();
  };

  const getAssignedName = (assignedUser) => {
    if (!assignedUser) return "Unassigned";
    if (typeof assignedUser === "object") return assignedUser.name;
    const user = users.find((u) => u._id === assignedUser);
    return user ? user.name : "Unassigned";
  };

  const handleStatusChange = async (taskId, newStatus) => {
  try {
    await updateTaskStatus(taskId, newStatus);
    
    if (newStatus === "Testing") {
      toast.success("Task sent for review! 🔎");
    } else if (newStatus === "Deployment") {
      toast.success("Task marked as COMPLETED! 🚀");
    } else {
      toast.success(`Task moved to ${newStatus}`);
    }
    
    fetchTasks(); // Refresh the board
  } catch (err) {
    toast.error("Failed to update task status");
  }
};

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Tasks</h1>
          <p className="text-slate-400 mt-1">
            Track project tasks across SDLC phases.
          </p>
        </div>

        <button
          className="btn-primary"
          onClick={() => {
            setEditingTask(null);
            setShowModal(true);
          }}
        >
          Create Task
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SDLC_PHASES.map((phase) => (
          <div
            key={phase}
            className={`card border-t-4 ${PHASE_HEADER_COLORS[phase] || ""}`}
          >
            <h2 className="font-semibold text-lg mb-4">{phase}</h2>

            <div className="space-y-3">
              {tasks.filter((task) => task.status === phase).length === 0 && (
                <p className="text-slate-500 text-sm">No tasks</p>
              )}

              {tasks
                .filter((task) => task.status === phase)
                .map((task) => (
                  <div key={task._id} className="bg-slate-800 rounded-lg p-4">
                    <h3 className="font-medium text-white">{task.title}</h3>

                    <p className="text-slate-400 text-sm mt-2">
                      {task.description || "No description"}
                    </p>

                    <div className="flex justify-between mt-4 text-sm">
                      <span className="text-slate-400">
                        {getAssignedName(task.assignedUser)}
                      </span>

                      <span
                        className={`badge ${
                          PRIORITY_COLORS[task.priority] || ""
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <select
                      className="input mt-4"
                      value={task.status}
                      onChange={(e) =>
                        handleMovePhase(task._id, e.target.value)
                      }
                    >
                      {SDLC_PHASES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>

                    <div className="flex flex-wrap gap-2 mt-4">
                      <button
                        className="btn-secondary"
                        onClick={() => {
                          setEditingTask(task);
                          setShowModal(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn-secondary"
                        onClick={() => setHistoryTask(task)}
                      >
                        History
                      </button>

                      <button
                        className="btn-danger"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <TaskFormModal
          task={editingTask}
          users={users}
          onSave={handleSave}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
        />
      )}

      {historyTask && (
        <TaskHistoryModal
          taskId={historyTask._id}
          taskTitle={historyTask.title}
          onClose={() => setHistoryTask(null)}
        />
      )}
    </div>
  );
}