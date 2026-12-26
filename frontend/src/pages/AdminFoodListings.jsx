
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../api/axios";

function AdminFoodListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedStatus = searchParams.get("status") || "all";

  const fetchListings = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await API.get("/admin/food-listings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setListings(response.data.listings || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load food listings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadListings = async () => {
      await fetchListings();
    };

    loadListings();
  }, []);

  const handleDelete = async (listingId, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(listingId);
      setError("");
      setSuccess("");

      const token = localStorage.getItem("token");

      const response = await API.delete(
        `/admin/food-listings/${listingId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess(
        response.data.message || "Food listing deleted successfully."
      );

      await fetchListings();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete food listing."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const filteredListings =
    selectedStatus === "all"
      ? listings
      : listings.filter((listing) => listing.status === selectedStatus);

  const handleFilterChange = (status) => {
    setSearchParams({ status });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg font-medium text-gray-600">
          Loading food listings...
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
            Manage Food Listings
          </h1>

          <p className="mt-3 text-gray-600">
            View and manage all food listings posted by farmers.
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
          {[
            { value: "all", label: "All Listings" },
            { value: "available", label: "Available Listings" },
            { value: "collected", label: "Collected Listings" },
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => handleFilterChange(filter.value)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                selectedStatus === filter.value
                  ? "bg-[#183D32] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-green-50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Listing Count */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Listings</p>
          <h2 className="mt-1 text-2xl font-bold text-[#183D32]">
            {filteredListings.length}
          </h2>
        </div>

        {/* Listings */}
        {filteredListings.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-gray-600">
              No food listings found.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <div
                key={listing._id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {listing.imageUrl ? (
                  <img
                    src={listing.imageUrl}
                    alt={listing.title}
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-green-50 text-5xl">
                    🥬
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-lg font-bold text-[#183D32]">
                      {listing.title}
                    </h2>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                      {listing.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    {listing.category}
                  </p>

                  <p className="mt-3 text-sm text-gray-600">
                    Quantity: {listing.quantity} {listing.unit}
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Type: {listing.listingType}
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Location: {listing.location}
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Farmer: {listing.farmer?.name || "Not available"}
                  </p>

                  <p className="mt-3 font-bold text-[#197332]">
                    {listing.listingType === "donation"
                      ? "Free Donation"
                      : `Rs. ${listing.price} / ${listing.unit}`}
                  </p>

                  <button
                    onClick={() =>
                      handleDelete(listing._id, listing.title)
                    }
                    disabled={deletingId === listing._id}
                    className="mt-5 w-full rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                  >
                    {deletingId === listing._id
                      ? "Deleting..."
                      : "Delete Listing"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminFoodListings;
