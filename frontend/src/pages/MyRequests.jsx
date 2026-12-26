
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMyRequests = async () => {
      const token = localStorage.getItem("token");

      try {
        const response = await API.get("/requests/my-requests", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setRequests(response.data.requests || []);
      } catch (err) {
        console.log("MY REQUESTS ERROR:", err.response?.data || err);

        setError(
          err.response?.data?.message || "Failed to load your requests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyRequests();
  }, []);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "collected":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg text-gray-600">Loading your requests...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-[#183D32]">
          My Requests
        </h1>

        <p className="mt-2 text-gray-600">
          View and track your produce requests.
        </p>

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </p>
        )}

        {!error && requests.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No Requests Yet
            </h2>

            <p className="mt-3 text-gray-500">
              You have not requested any produce yet.
            </p>

            <Link
              to="/browse"
              className="mt-6 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
            >
              Browse Produce
            </Link>
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {requests.map((request) => {
            const product = request.foodListing || {};
            const farmer = request.farmer || {};

            return (
              <div
                key={request._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <img
                    src={product.imageUrl || "/images/carrots.jpg"}
                    alt={product.title || "Produce"}
                    className="h-36 w-full rounded-xl object-cover sm:w-36"
                  />

                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800">
                      {product.title || "Produce"}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      {product.category || "Category unavailable"}
                    </p>

                    <p className="mt-2 font-semibold text-green-700">
                      Quantity:{" "}
                      {request.requestedQuantity ?? request.quantity}{" "}
                      {product.unit || ""}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-600">
                    <strong>Farmer:</strong>{" "}
                    {farmer.name || "Not available"}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    <strong>Location:</strong>{" "}
                    {farmer.address || farmer.location || "Not available"}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    <strong>Message:</strong>{" "}
                    {request.message || "No message"}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-gray-600">
                      Request Status
                    </span>

                    <span
                      className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${getStatusStyle(
                        request.status
                      )}`}
                    >
                      {request.status || "Pending"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MyRequests;
