import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { FiUsers, FiAward, FiStar, FiActivity, FiTrash2, FiShield, FiTrendingUp, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ total_users: 0, total_xp: 0, total_modules: 0, active_streaks: 0 });
  const [loading, setLoading] = useState(true);
  const [announcementText, setAnnouncementText] = useState("");
  const [isSending, setIsSending] = useState(false);

  const { user: currentUser } = useContext(AuthContext);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data.data.users || []);
      setStats(response.data.data.stats || { total_users: 0, total_xp: 0, total_modules: 0, active_streaks: 0 });
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      try {
        await api.delete(`/admin/users/${userId}`);
        toast.success("User deleted successfully");
        fetchUsers();
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to delete user");
      }
    }
  };

  const handlePromoteUser = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'student' : 'admin';
    const action = newRole === 'admin' ? 'promote to admin' : 'demote to student';
    
    if (window.confirm(`Are you sure you want to ${action} this user?`)) {
      try {
        await api.put(`/admin/users/${userId}/role`, { role: newRole });
        toast.success(`User role updated to ${newRole}`);
        fetchUsers();
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to update role");
      }
    }
  };

  const handleSendAnnouncement = async () => {
    if (!announcementText.trim()) return;
    
    if (window.confirm("Broadcast this announcement to ALL users?")) {
      setIsSending(true);
      try {
        await api.post('/admin/announcements', { message: announcementText });
        toast.success("Announcement broadcast successfully!");
        setAnnouncementText("");
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to broadcast announcement");
      } finally {
        setIsSending(false);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-6">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
          Admin Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">Monitor student progress and platform engagement.</p>
      </div>

      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-500 dark:text-slate-400">Total Users</h3>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg"><FiUsers className="text-xl" /></div>
            </div>
            <p className="text-3xl font-black text-slate-800 dark:text-white">{stats.total_users}</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-500 dark:text-slate-400">Platform XP</h3>
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-lg"><FiStar className="text-xl" /></div>
            </div>
            <p className="text-3xl font-black text-slate-800 dark:text-white">{stats.total_xp.toLocaleString()}</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-500 dark:text-slate-400">Modules Completed</h3>
              <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg"><FiAward className="text-xl" /></div>
            </div>
            <p className="text-3xl font-black text-slate-800 dark:text-white">{stats.total_modules.toLocaleString()}</p>
          </div>
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-500 dark:text-slate-400">Active Streaks</h3>
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg"><FiTrendingUp className="text-xl" /></div>
            </div>
            <p className="text-3xl font-black text-slate-800 dark:text-white">{stats.active_streaks}</p>
          </div>
        </div>
      )}

      {/* Broadcast Announcement Section */}
      {!loading && (
        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg mb-10">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <FiSend className="text-blue-500" /> Broadcast Announcement
          </h2>
          <div className="flex flex-col gap-4">
            <textarea
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              rows="3"
              placeholder="Type a message to instantly notify all users..."
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
            ></textarea>
            <div className="flex justify-end">
              <button
                onClick={handleSendAnnouncement}
                disabled={!announcementText.trim() || isSending}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-md hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSending ? "Broadcasting..." : "Send to All Users"}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-20 text-slate-400 animate-pulse">Loading platform data...</div>
      ) : (
        <div className="glass-panel rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold border-b border-slate-200 dark:border-slate-700">Student</th>
                  <th className="p-4 font-semibold border-b border-slate-200 dark:border-slate-700">Role</th>
                  <th className="p-4 font-semibold border-b border-slate-200 dark:border-slate-700">Level & XP</th>
                  <th className="p-4 font-semibold border-b border-slate-200 dark:border-slate-700">Modules Completed</th>
                  <th className="p-4 font-semibold border-b border-slate-200 dark:border-slate-700">Streak</th>
                  <th className="p-4 font-semibold border-b border-slate-200 dark:border-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold shrink-0">
                          {u.name ? u.name.charAt(0).toUpperCase() : '?'}
                        </div>
                        <div>
                          <div className="font-bold text-slate-800 dark:text-slate-200">{u.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-500">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-semibold ${u.role === 'admin' ? 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                        {u.role || 'student'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <FiStar className="text-yellow-500" />
                        <span className="font-bold text-slate-700 dark:text-slate-300">Lv {u.level || 1}</span>
                        <span className="text-xs text-slate-500">({u.xp || 0} XP)</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <FiAward className="text-emerald-500" />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{u.completed_modules ? u.completed_modules.length : 0} modules</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <FiActivity className="text-orange-500" />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{u.current_streak || 0} days</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handlePromoteUser(u._id, u.role)}
                          disabled={u._id === currentUser?.id}
                          title={u.role === 'admin' ? "Demote to Student" : "Promote to Admin"}
                          className={`p-2 rounded-lg transition-colors ${u._id === currentUser?.id ? 'opacity-30 cursor-not-allowed' : 'hover:bg-purple-100 text-purple-600 dark:hover:bg-purple-500/20 dark:text-purple-400'}`}
                        >
                          <FiShield />
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(u._id)}
                          disabled={u._id === currentUser?.id}
                          title="Delete User"
                          className={`p-2 rounded-lg transition-colors ${u._id === currentUser?.id ? 'opacity-30 cursor-not-allowed' : 'hover:bg-red-100 text-red-600 dark:hover:bg-red-500/20 dark:text-red-400'}`}
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
