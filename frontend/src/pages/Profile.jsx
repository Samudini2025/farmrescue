
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to view your profile.");
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (err) {
        console.log("PROFILE ERROR:", err.response?.data || err);

        setError(
          err.response?.data?.message || "Failed to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-[#FAF9F0]"
        style={{
          backgroundImage: "url('/bg-image.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <p className="text-lg text-gray-600">Loading your profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F0] px-4"
        style={{
          backgroundImage: "url('/bg-image.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <p className="text-red-600">{error}</p>

        <Link
          to="/login"
          className="mt-5 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#FAF9F0] px-4 py-10"
      style={{
        backgroundImage: "url('/bg-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto max-w-3xl">

        {/* Heading */}
        <div className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-5xl">
            👨‍🌾
          </div>

          <h1 className="mt-5 text-3xl font-bold text-[#183D32]">
            My Profile
          </h1>

          <p className="mt-2 text-gray-600">
            View your FarmRescue account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-10">

          <div className="border-b border-gray-100 pb-5">
            <h2 className="text-xl font-bold text-[#183D32]">
              Personal Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Your registered account details.
            </p>
          </div>

          {/* Name */}
          <div className="border-b border-gray-100 py-5">
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="mt-2 font-semibold text-gray-800">
              {user?.name || "Not available"}
            </p>
          </div>

          {/* Email */}
          <div className="border-b border-gray-100 py-5">
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="mt-2 font-semibold text-gray-800">
              {user?.email || "Not available"}
            </p>
          </div>

          {/* Phone */}
          <div className="border-b border-gray-100 py-5">
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="mt-2 font-semibold text-gray-800">
              {user?.phone || "Not available"}
            </p>
          </div>

          {/* Address */}
          <div className="border-b border-gray-100 py-5">
            <p className="text-sm text-gray-500">Address</p>
            <p className="mt-2 font-semibold text-gray-800">
              {user?.address || "Not available"}
            </p>
          </div>

          {/* Role */}
          <div className="py-5">
            <p className="text-sm text-gray-500">Account Type</p>

            <span className="mt-2 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold capitalize text-green-800">
              {user?.role || "Farmer"}
            </span>
          </div>

        </div>

        {/* Back Button */}
        <div className="mt-7 text-center">
          <Link
            to="/farmer-dashboard"
            className="inline-block rounded-lg bg-green-700 px-7 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            ← Back to Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Profile;
