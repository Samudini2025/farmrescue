
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await API.get("/admin/dashboard-stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(response.data.statistics);
      } catch (err) {
        console.log("ADMIN DASHBOARD ERROR:", err);
        setError(
          err.response?.data?.message ||
          "Failed to load dashboard statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers,
      icon: "👥",
      color: "bg-blue-100",
      link: "/admin-users?role=all",
    },
    {
      title: "Total Farmers",
      value: stats?.totalFarmers,
      icon: "👨‍🌾",
      color: "bg-green-100",
      link: "/admin-users?role=farmer",
    },
    {
      title: "Total Buyers",
      value: stats?.totalBuyers,
      icon: "🛒",
      color: "bg-yellow-100",
      link: "/admin-users?role=buyer",
    },
    {
      title: "Total Listings",
      value: stats?.totalListings,
      icon: "📦",
      color: "bg-purple-100",
      link: "/admin-food-listings?status=all",
    },
    {
      title: "Available Listings",
      value: stats?.availableListings,
      icon: "🥬",
      color: "bg-lime-100",
      link: "/admin-food-listings?status=available",
    },
    {
      title: "Pending Requests",
      value: stats?.pendingRequests,
      icon: "⏳",
      color: "bg-orange-100",
      link: "/admin-requests?status=pending",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg font-medium text-gray-600">
          Loading admin dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Heading */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#78A64A]">
            FarmRescue Administration
          </p>

          <h1 className="mt-2 font-serif text-3xl font-bold text-[#183D32] md:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-gray-600">
            Monitor users, food listings, and platform activities.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Statistics Cards */}
        {!error && stats && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {statCards.map((card) => (
              <Link
                key={card.title}
                to={card.link}
                className="block rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#78A64A]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {card.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#183D32]">
                      {card.value ?? 0}
                    </h2>

                    <p className="mt-3 text-xs font-semibold text-[#197332]">
                      View Details →
                    </p>
                  </div>

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${card.color}`}
                  >
                    {card.icon}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Admin Information */}
        <div className="mt-10 rounded-2xl bg-[#183D32] p-7 text-white shadow-md md:p-10">
          <h2 className="font-serif text-2xl font-bold">
            Welcome to FarmRescue Admin Panel
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-green-100">
            Manage the FarmRescue platform, monitor registered users,
            and keep track of food listings and community requests.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-full bg-[#F2B923] px-7 py-3 font-semibold text-[#183D32] transition hover:bg-[#E5A913]"
          >
            Visit Website →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
