import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiUsers, FiTrash2, FiSearch, FiMail, FiBookOpen } from 'react-icons/fi';
import SideAlertDrawer from '../SideAlertDrawer.jsx';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/olms-api/user/all-users');
      setUsers(Array.isArray(res.data) ? res.data : res.data.users || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete) return;
    try {
      await axios.delete(`/olms-api/user/${userToDelete._id}`);
      setUsers((prev) => prev.filter((u) => u._id !== userToDelete._id));
      toast.success('User deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    } finally {
      setUserToDelete(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = searchTerm.toLowerCase();
    return (
      u.fullname?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6 md:p-8 bg-[#f8fafc] min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563eb]">
            Admin Panel
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-[#1e293b] mt-1">
            All Registered Users
          </h2>
        </div>

        <div className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-2xl border border-slate-200/80 shadow-xs self-start">
          <FiUsers className="text-[#2563eb]" />
          <span className="text-sm font-bold text-[#1e293b]">{users.length}</span>
          <span className="text-xs font-semibold text-slate-400">Total Users</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs mb-6 flex items-center gap-3">
        <FiSearch className="text-slate-400 shrink-0" size={18} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full bg-transparent outline-none text-sm text-[#1e293b] placeholder:text-slate-400"
        />
      </div>

      {/* Users Table Card */}
      <div className="bg-white rounded-[2rem] border border-slate-200/80 shadow-xl shadow-blue-900/5 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm font-semibold text-slate-400">
            Loading users...
          </div>
        ) : filteredUsers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f8fafc] border-b border-slate-200/70 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-4 px-6">User</th>
                  <th className="py-4 px-6">Email</th>
                  <th className="py-4 px-6">Enrolled Courses</th>
                  <th className="py-4 px-6">Joined</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-[#f8fafc]/80 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-[#1e293b]">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563eb] font-extrabold text-xs flex items-center justify-center shrink-0">
                          {user.fullname?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <span className="truncate max-w-[180px]">{user.fullname}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <FiMail className="text-slate-400 shrink-0" size={14} />
                        {user.email}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#2563eb] border border-blue-100">
                        <FiBookOpen size={12} />
                        {user.enrolledCourses?.length || 0}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs font-medium text-slate-400">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })
                        : '—'}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => setUserToDelete(user)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all"
                      >
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-14 text-center text-slate-400 text-sm font-medium">
            No users found.
          </div>
        )}
      </div>

      {/* Delete Confirmation Alert */}
      <SideAlertDrawer
        open={Boolean(userToDelete)}
        onClose={() => setUserToDelete(null)}
        onConfirm={confirmDeleteUser}
        variant="danger"
        badge="Delete User"
        title={`Delete "${userToDelete?.fullname || 'User'}"?`}
        description={`This will permanently remove ${userToDelete?.email || 'this account'} from the database.`}
        confirmLabel="Yes, Delete"
        cancelLabel="Cancel"
      />
    </div>
  );
}

export default AdminDashboard;