
import { useState, useEffect } from "react";

import API from "../api/axios";

function FarmerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Get received requests
  const fetchRequests = async () => {
    const token = localStorage.getItem("token");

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
        err.response?.data?.message ||
          "Failed to load received requests."
      );
    }
  };

  // Initial request loading
  useEffect(() => {
    const checkFarmerAndFetch = async () => {
      const token = localStorage.getItem("token");
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (!token || user?.role !== "farmer") {
        setError("Please login with a farmer account.");
        setLoading(false);
        return;
      }

      await fetchRequests();
      setLoading(false);
    };

    checkFarmerAndFetch();
  }, []);

  // Accept or reject request
  const handleRequestStatus = async (requestId, status) => {
    const token = localStorage.getItem("token");

    setError("");
    setActionLoading(requestId);

    try {
      await API.put(
        `/requests/${requestId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchRequests();
    } catch (err) {
      console.log("UPDATE REQUEST ERROR:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
          "Failed to update request status."
      );
    } finally {
      setActionLoading("");
    }
  };

  
  // Confirm Payment & Collection
const handleCollection = async (requestId) => {
  const token = localStorage.getItem("token");

  setError("");
  setSuccessMessage("");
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

    // Refresh requests from database
    const updatedResponse = await API.get("/requests/received", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setRequests(updatedResponse.data.requests || []);

    setSuccessMessage(
      response.data.message ||
      "Payment and food collection confirmed successfully!"
    );

  } catch (err) {
    console.log("COLLECTION ERROR:", err.response?.data || err);

    setError(
      err.response?.data?.message ||
      "Failed to confirm payment and collection."
    );
  } finally {
    setActionLoading("");
  }
};

  // Request status styles
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return "bg-green-100 text-green-700";

      case "rejected":
        return "bg-red-100 text-red-700";

      case "collected":
      case "completed":
        return "bg-blue-100 text-blue-700";

      case "cancelled":
        return "bg-gray-100 text-gray-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  // Payment method labels
  const getPaymentMethod = (method) => {
    switch (method) {
      case "cash_on_collection":
        return "Cash on Collection";

      case "bank_transfer":
        return "Bank Transfer";

      case "not_required":
        return "No Payment Required";

      default:
        return "Not available";
    }
  };

  // Payment status labels
  const getPaymentStatus = (status) => {
    switch (status) {
      case "paid":
        return "Paid";

      case "pending":
        return "Pending";

      case "not_required":
        return "Not Required";

      default:
        return "Not available";
    }
  };

  // Payment status styles
  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-700";

      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "not_required":
        return "bg-gray-100 text-gray-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // Loading screen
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

        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-[#183D32]">
          Buyer Requests
        </h1>

        <p className="mt-2 text-gray-600">
          Manage produce requests received from buyers.
        </p>

        {/* Error Message */}
        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Success Message */}
        {successMessage && (
             <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
            {successMessage}
            </div>
        )}

        {/* Empty State */}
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

        {/* Request Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {requests.map((request) => {
            const product = request.foodListing || {};
            const buyer = request.buyer || {};

            // Correctly get request status
            const requestStatus = (
              request.status || ""
            ).toLowerCase();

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

                {/* Payment Details */}
                <div className="mt-5 rounded-xl bg-[#FAF9F0] p-4">
                  <h3 className="font-bold text-[#183D32]">
                    Payment Details
                  </h3>

                  <p className="mt-3 text-sm text-gray-600">
                    <strong>Payment Method:</strong>{" "}
                    {getPaymentMethod(request.paymentMethod)}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-gray-600">
                      Payment Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getPaymentStatusStyle(
                        request.paymentStatus
                      )}`}
                    >
                      {getPaymentStatus(request.paymentStatus)}
                    </span>
                  </div>
                </div>

                {/* Request Status */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                  <span className="font-semibold text-gray-700">
                    Status
                  </span>

                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${getStatusStyle(
                      requestStatus
                    )}`}
                  >
                    {requestStatus || "Pending"}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap gap-3">

                  {/* Pending Request */}
                  {requestStatus === "pending" && (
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

                  {/* Accepted Sale Request */}
                  {requestStatus === "accepted" &&
                    request.requestType === "purchase" &&
                    request.paymentMethod === "cash_on_collection" && (
                      <button
                        onClick={() => handleCollection(request._id)}
                        disabled={actionLoading === request._id}
                        className="w-full rounded-lg bg-green-700 px-4 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                      >
                        {actionLoading === request._id
                          ? "Please wait..."
                          : "Confirm Payment & Collection"}
                      </button>
                    )}

                  {/* Waiting for Payment Method */}
                  {requestStatus === "accepted" &&
                    request.requestType === "purchase" &&
                    request.paymentMethod !== "cash_on_collection" && (
                      <p className="w-full rounded-lg bg-yellow-50 p-3 text-sm text-yellow-700">
                        Waiting for buyer to select Cash on Collection.
                      </p>
                    )}

                  {/* Accepted Donation Request */}
                  {requestStatus === "accepted" &&
                    request.requestType === "donation" && (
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

                  {/* Rejected Request */}
                  {requestStatus === "rejected" && (
                    <p className="text-sm text-red-600">
                      This request was rejected.
                    </p>
                  )}

                  {/* Collected Request */}
                  {requestStatus === "collected" && (
                    <p className="text-sm font-semibold text-blue-700">
                      {request.requestType === "purchase"
                        ? "Payment received and produce collected successfully."
                        : "Donation collection completed."}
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
