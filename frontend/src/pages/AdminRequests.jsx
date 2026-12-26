
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../api/axios";

function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedStatus = searchParams.get("status") || "pending";

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      // Retrieve all requests from the admin API
      const response = await API.get("/admin/requests", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRequests(response.data.requests || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadRequests = async () => {
      await fetchRequests();
    };

    loadRequests();
  }, []);

  const filteredRequests =
    selectedStatus === "all"
      ? requests
      : requests.filter((request) => request.status === selectedStatus);

  const handleFilterChange = (status) => {
    setSearchParams({ status });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg font-medium text-gray-600">
          Loading requests...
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
            Manage Requests
          </h1>

          <p className="mt-3 text-gray-600">
            Monitor buyer requests and their collection progress.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Status Filters */}
        <div className="mb-7 flex flex-wrap gap-3">
          {[
            { value: "pending", label: "Pending" },
            { value: "accepted", label: "Accepted" },
            { value: "rejected", label: "Rejected" },
            { value: "collected", label: "Collected" },
            { value: "all", label: "All Requests" },
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => handleFilterChange(filter.value)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold capitalize transition ${
                selectedStatus === filter.value
                  ? "bg-[#183D32] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-green-50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Request Count */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            {selectedStatus === "all"
              ? "Total Requests"
              : `${selectedStatus} Requests`}
          </p>

          <h2 className="mt-1 text-2xl font-bold capitalize text-[#183D32]">
            {filteredRequests.length}
          </h2>
        </div>

        {/* Requests */}
        {filteredRequests.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-semibold text-gray-600">
              No requests found.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">

            {filteredRequests.map((request) => (
              <div
                key={request._id}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold text-[#183D32]">
                    {request.foodListing?.title || "Produce unavailable"}
                  </h2>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                    {request.status}
                  </span>
                </div>

                <div className="mt-5 space-y-3 text-sm text-gray-600">
                  <p>
                    <strong className="text-[#183D32]">Buyer:</strong>{" "}
                    {request.buyer?.name || "Not available"}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Buyer Email:</strong>{" "}
                    {request.buyer?.email || "Not available"}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Farmer:</strong>{" "}
                    {request.farmer?.name || "Not available"}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Food Category:</strong>{" "}
                    {request.foodListing?.category || "Not available"}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Quantity:</strong>{" "}
                    {request.requestedQuantity}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Request Type:</strong>{" "}
                    {request.requestType || "Not available"}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Payment Method:</strong>{" "}
                    {request.paymentMethod === "cash_on_collection"
                      ? "Cash on Collection"
                      : request.paymentMethod === "bank_transfer"
                      ? "Bank Transfer"
                      : "Not Required"}
                  </p>

                  <p>
                    <strong className="text-[#183D32]">Payment Status:</strong>{" "}
                    {request.paymentStatus || "Not available"}
                  </p>

                  {request.message && (
                    <p>
                      <strong className="text-[#183D32]">Message:</strong>{" "}
                      {request.message}
                    </p>
                  )}

                  <p>
                    <strong className="text-[#183D32]">Requested Date:</strong>{" "}
                    {request.createdAt
                      ? new Date(request.createdAt).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminRequests;
