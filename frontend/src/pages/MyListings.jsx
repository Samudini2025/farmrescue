
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  // Fetch farmer's listings
  const fetchMyListings = async () => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || user?.role !== "farmer") {
      setError("Please login with a farmer account.");
      setLoading(false);
      return;
    }

    try {
      const response = await API.get("/food-listings/my-listings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setListings(response.data.listings || []);
    } catch (err) {
      console.log("MY LISTINGS ERROR:", err.response?.data || err);

      setError(
        err.response?.data?.message || "Failed to load your listings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadMyListings = async () => {
      await fetchMyListings();
    };

    loadMyListings();
  }, []);

  // Delete listing
  const handleDelete = async (listingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this food listing?"
    );

    if (!confirmed) return;

    const token = localStorage.getItem("token");

    setDeletingId(listingId);
    setError("");

    try {
      await API.delete(`/food-listings/${listingId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setListings((previousListings) =>
        previousListings.filter((listing) => listing._id !== listingId)
      );

      alert("Food listing deleted successfully!");
    } catch (err) {
      console.log("DELETE LISTING ERROR:", err.response?.data || err);

      setError(
        err.response?.data?.message || "Failed to delete food listing."
      );
    } finally {
      setDeletingId("");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg text-gray-600">Loading your listings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-[#183D32]">
              My Listings
            </h1>

            <p className="mt-2 text-gray-600">
              View and manage your food listings.
            </p>
          </div>

          <Link
            to="/create-listing"
            className="inline-block rounded-lg bg-green-700 px-5 py-3 text-center font-semibold text-white hover:bg-green-800"
          >
            + Add New Produce
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </p>
        )}

        {/* Empty State */}
        {!error && listings.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <div className="text-5xl">🥕</div>

            <h2 className="mt-4 text-xl font-bold text-gray-800">
              No Listings Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You have not added any food listings yet.
            </p>

            <Link
              to="/create-listing"
              className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
            >
              Add Your First Produce
            </Link>
          </div>
        )}

        {/* Listings */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <div
              key={listing._id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <img
                src={listing.imageUrl || "/images/carrots.jpg"}
                alt={listing.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-800">
                    {listing.listingType}
                  </span>

                  <span className="text-xs font-medium capitalize text-gray-500">
                    {listing.status}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-gray-800">
                  {listing.title}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {listing.category}
                </p>

                <p className="mt-3 font-semibold text-green-700">
                  {listing.listingType === "donation"
                    ? "Free"
                    : `Rs. ${listing.price} / ${listing.unit}`}
                </p>

                <div className="mt-3 space-y-2 text-sm text-gray-600">
                  <p>
                    <strong>Quantity:</strong> {listing.quantity}{" "}
                    {listing.unit}
                  </p>

                  <p>
                    <strong>Location:</strong> {listing.location}
                  </p>

                  <p>
                    <strong>Expiry Date:</strong>{" "}
                    {new Date(listing.expiryDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleDelete(listing._id)}
                    disabled={deletingId === listing._id}
                    className="w-full rounded-lg bg-red-50 px-4 py-3 font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                  >
                    {deletingId === listing._id
                      ? "Deleting..."
                      : "Delete Listing"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MyListings;
