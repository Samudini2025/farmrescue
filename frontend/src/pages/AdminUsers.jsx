
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../api/axios";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedRole = searchParams.get("role") || "all";

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await API.get("/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadUsers = async () => {
      await fetchUsers();
    };

    loadUsers();
  }, []);

  const handleDelete = async (userId, userName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${userName}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(userId);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");

      const response = await API.delete(`/admin/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSuccess(response.data.message || "User deleted successfully.");

      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete user."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredUsers =
    selectedRole === "all"
      ? users
      : users.filter((user) => user.role === selectedRole);

  const handleFilterChange = (role) => {
    setSearchParams({ role });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg font-medium text-gray-600">
          Loading users...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8">
          <Link
            to="/admin-dashboard"
            className="text-sm font-semibold text-[#197332] hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <p className="mt-6 text-sm font-bold uppercase tracking-widest text-[#78A64A]">
            FarmRescue Administration
          </p>

          <h1 className="mt-2 font-serif text-3xl font-bold text-[#183D32] md:text-4xl">
            Manage Users
          </h1>

          <p className="mt-3 text-gray-600">
            View and manage registered farmers and buyers.
          </p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
            {success}
          </div>
        )}

        {/* Filter Buttons */}
        <div className="mb-7 flex flex-wrap gap-3">
          {["all", "farmer", "buyer"].map((role) => (
            <button
              key={role}
              onClick={() => handleFilterChange(role)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition ${
                selectedRole === role
                  ? "bg-[#183D32] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-green-50"
              }`}
            >
              {role === "all" ? "All Users" : `${role}s`}
            </button>
          ))}
        </div>

        {/* User Count */}
        <div className="mb-5 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Users</p>
          <h2 className="mt-1 text-2xl font-bold text-[#183D32]">
            {filteredUsers.length}
          </h2>
        </div>

        {/* Users List */}
        {filteredUsers.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-gray-600">
              No users found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[#183D32] text-white">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold">User</th>
                  <th className="px-6 py-4 text-sm font-semibold">Email</th>
                  <th className="px-6 py-4 text-sm font-semibold">Phone</th>
                  <th className="px-6 py-4 text-sm font-semibold">Role</th>
                  <th className="px-6 py-4 text-sm font-semibold">Address</th>
                  <th className="px-6 py-4 text-sm font-semibold">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-100 last:border-0 hover:bg-[#FAF9F0]"
                  >
                    <td className="px-6 py-4 font-semibold text-[#183D32]">
                      {user.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {user.phone || "Not available"}
                    </td>

                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        user.role === "farmer"
                          ? "bg-green-100 text-green-700"
                          : user.role === "buyer"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-purple-100 text-purple-700"
                      }`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {user.address || "Not available"}
                    </td>

                    <td className="px-6 py-4">
                      {user.role === "admin" ? (
                        <span className="text-xs font-semibold text-purple-600">
                          Protected
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDelete(user._id, user.name)}
                          disabled={deletingId === user._id}
                          className="rounded-lg bg-red-50 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          {deletingId === user._id ? "Deleting..." : "Delete"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminUsers;
