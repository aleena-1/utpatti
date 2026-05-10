import { useEffect, useState, useContext } from "react";
import { Link, Navigate } from "react-router-dom";
import UserFormModal from "../components/UserFormModal";
import { UserContext } from "../context/UserContext";
import { getUsers, createUser, updateUser, deleteUser } from "../services/api";
import { ROLE_COLORS } from "../utils/constants";
import Loader from "../components/Loader";
import toast from "react-hot-toast";

export default function UsersPage() {
  const { user: currentUser } = useContext(UserContext);
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (currentUser?.role === "Manager") fetchUsers();
  }, [currentUser]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to sync team data");
    } finally {
      setLoading(false);
    }
  };

  if (currentUser?.role !== "Manager") {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSave = async (form) => {
    try {
      if (editingUser) {
        await updateUser(editingUser._id, form);
        toast.success("Profile updated");
      } else {
        await createUser(form);
        toast.success("New member invited");
      }
      fetchUsers();
      setShowModal(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Remove this member from the Utpatti team?")) {
      try {
        await deleteUser(id);
        toast.success("Member removed");
        fetchUsers();
      } catch (err) {
        toast.error("Deletion failed");
      }
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Team Management</h1>
          <p className="text-slate-400">Administrative controls for project collaborators.</p>
        </div>
        <button onClick={() => { setEditingUser(null); setShowModal(true); }} className="btn-primary">
          Add Member
        </button>
      </div>

      <div className="card bg-slate-900/50 border-slate-800">
        <input
          className="input bg-slate-950/50 border-slate-800"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card bg-slate-900 border-slate-800 overflow-hidden">
        {loading ? <Loader text="Retrieving records..." /> : (
          <table className="w-full text-left">
            <thead className="bg-slate-950/50 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredUsers.map((u) => (
                <tr key={u._id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{u.name}</td>
                  <td className="px-6 py-4 text-slate-400 text-sm">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${ROLE_COLORS[u.role]}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button onClick={() => { setEditingUser(u); setShowModal(true); }} className="text-brand-500 hover:text-brand-400 text-xs font-bold">EDIT</button>
                    <button onClick={() => handleDelete(u._id)} className="text-red-500 hover:text-red-400 text-xs font-bold">DELETE</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && <UserFormModal user={editingUser} onSave={handleSave} onClose={() => setShowModal(false)} />}
    </div>
  );
}