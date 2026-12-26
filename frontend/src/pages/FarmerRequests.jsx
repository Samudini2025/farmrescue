
import { useState, useEffect } from "react";
import API from "../api/axios";

function FarmerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");

  // Get received requests
  useEffect(() => {
    const fetchRequests = async () => {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (!token || user?.role !== "farmer") {
        setError("Please login with a farmer account.");
        setLoading(false);
        return;
      }

      try {
        const response = await API.get("/requests/received", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setRequests(response.data.requests || []);
      } catch (err) {
        console.log("FARMER REQUESTS ERROR:", err.response?.data || err);

        setError(
          err.response?.data?.message || "Failed to load received requests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  // Accept or reject request
  const handleRequestStatus = async (requestId, status) => {
    const token = localStorage.getItem("token");

    setError("");
    setActionLoading(requestId);

    try {
      const response = await API.put(
        `/requests/${requestId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request._id === requestId
            ? { ...request, ...response.data.request }
            : request
        )
      );
    } catch (err) {
      console.log("UPDATE REQUEST ERROR:", err.response?.data || err);

      setError(
        err.response?.data?.message || "Failed to update request status."
      );
    } finally {
      setActionLoading("");
    }
  };

  // Confirm collection
  const handleCollection = async (requestId) => {
    const token = localStorage.getItem("token");

    setError("");
    setActionLoading(requestId);

    try {
      const response = await API.put(
        `/requests/${requestId}/collect`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequests((previousRequests) =>
        previousRequests.map((request) =>
          request._id === requestId
            ? { ...request, ...response.data.request }
            : request
        )
      );

      alert("Collection confirmed successfully!");
    } catch (err) {
      console.log("COLLECTION ERROR:", err.response?.data || err);

      setError(
        err.response?.data?.message || "Failed to confirm collection."
      );
    } finally {
      setActionLoading("");
    }
  };

  // Status styles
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
        <p className="text-lg text-gray-600">
          Loading received requests...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold text-[#183D32]">
          Buyer Requests
        </h1>

        <p className="mt-2 text-gray-600">
          Manage produce requests received from buyers.
        </p>

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        {!error && requests.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800">
              No Requests Yet
            </h2>

            <p className="mt-3 text-gray-500">
              You have not received any produce requests yet.
            </p>
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          {requests.map((request) => {
            const product = request.foodListing || {};
            const buyer = request.buyer || {};

            return (
              <div
                key={request._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                {/* Product Details */}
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
                      Requested: {request.requestedQuantity}{" "}
                      {product.unit || ""}
                    </p>

                    <p className="mt-1 text-sm capitalize text-gray-600">
                      Request Type: {request.requestType || "Not available"}
                    </p>
                  </div>
                </div>

                {/* Buyer Information */}
                <div className="mt-5 border-t border-gray-100 pt-4">
                  <h3 className="font-bold text-gray-800">
                    Buyer Information
                  </h3>

                  <p className="mt-3 text-sm text-gray-600">
                    <strong>Name:</strong>{" "}
                    {buyer.name || "Not available"}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    <strong>Phone:</strong>{" "}
                    {buyer.phone || "Not available"}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    <strong>Address:</strong>{" "}
                    {buyer.address || "Not available"}
                  </p>

                  <p className="mt-2 text-sm text-gray-600">
                    <strong>Message:</strong>{" "}
                    {request.message || "No message"}
                  </p>
                </div>

                {/* Request Status */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                  <span className="font-semibold text-gray-700">
                    Status
                  </span>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${getStatusStyle(
                      request.status
                    )}`}
                  >
                    {request.status || "Pending"}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap gap-3">

                  {request.status === "pending" && (
                    <>
                      <button
                        onClick={() =>
                          handleRequestStatus(request._id, "accepted")
                        }
                        disabled={actionLoading === request._id}
                        className="flex-1 rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                      >
                        {actionLoading === request._id
                          ? "Please wait..."
                          : "Accept"}
                      </button>

                      <button
                        onClick={() =>
                          handleRequestStatus(request._id, "rejected")
                        }
                        disabled={actionLoading === request._id}
                        className="flex-1 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {request.status === "accepted" && (
                    <button
                      onClick={() => handleCollection(request._id)}
                      disabled={actionLoading === request._id}
                      className="w-full rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                    >
                      {actionLoading === request._id
                        ? "Please wait..."
                        : "Confirm Collection"}
                    </button>
                  )}

                  {request.status === "rejected" && (
                    <p className="text-sm text-red-600">
                      This request was rejected.
                    </p>
                  )}

                  {request.status === "collected" && (
                    <p className="text-sm font-semibold text-blue-700">
                      Produce collection completed.
                    </p>
                  )}

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}

export default FarmerRequests;
