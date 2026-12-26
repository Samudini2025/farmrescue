
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedMethods, setSelectedMethods] = useState({});
  const [savingRequestId, setSavingRequestId] = useState("");
  const [paymentErrors, setPaymentErrors] = useState({});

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

  const handlePaymentMethodChange = (requestId, method) => {
    setSelectedMethods((prev) => ({
      ...prev,
      [requestId]: method,
    }));

    setPaymentErrors((prev) => ({
      ...prev,
      [requestId]: "",
    }));
  };

  const handleSavePaymentMethod = async (requestId) => {
    const paymentMethod = selectedMethods[requestId];

    if (!paymentMethod) {
      setPaymentErrors((prev) => ({
        ...prev,
        [requestId]: "Please select a payment method.",
      }));
      return;
    }

    const token = localStorage.getItem("token");

    try {
      setSavingRequestId(requestId);

      const response = await API.put(
        `/requests/${requestId}/payment-method`,
        { paymentMethod },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setRequests((prev) =>
        prev.map((request) =>
          request._id === requestId
            ? { ...request, ...response.data.request }
            : request
        )
      );

      setPaymentErrors((prev) => ({
        ...prev,
        [requestId]: "",
      }));

    } catch (err) {
      console.log("PAYMENT METHOD ERROR:", err.response?.data || err);

      setPaymentErrors((prev) => ({
        ...prev,
        [requestId]:
          err.response?.data?.message ||
          "Failed to save payment method.",
      }));
    } finally {
      setSavingRequestId("");
    }
  };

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

  const getPaymentMethod = (method) => {
    switch (method) {
      case "cash_on_collection":
        return "Cash on Collection";
      case "bank_transfer":
        return "Bank Transfer";
      case "not_required":
        return "Not Selected";
      default:
        return "Not available";
    }
  };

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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg text-gray-600">
          Loading your requests...
        </p>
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

            const unavailable =
              request.listingUnavailable || !request.foodListing;

            const isSaleRequest = request.requestType === "purchase";

            const canSelectPayment =
              isSaleRequest &&
              request.status === "accepted" &&
              request.paymentMethod === "not_required" &&
              request.paymentStatus !== "paid";

            return (
              <div
                key={request._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 sm:flex-row">
                  <img
                    src={product.imageUrl || "/images/carrots.jpg"}
                    alt={product.title || "Produce"}
                    className={`h-36 w-full rounded-xl object-cover sm:w-36 ${
                      unavailable ? "grayscale opacity-60" : ""
                    }`}
                  />

                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-800">
                      {product.title || "Produce"}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      {product.category || "Category unavailable"}
                    </p>

                    <p className="mt-2 font-semibold text-green-700">
                      Quantity: {request.requestedQuantity ?? request.quantity}{" "}
                      {product.unit || ""}
                    </p>

                    {unavailable && (
                      <p className="mt-3 inline-block rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
                        Listing No Longer Available
                      </p>
                    )}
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

                  {/* Payment Details */}
                  <div className="mt-5 rounded-xl bg-[#FAF9F0] p-4">
                    <h3 className="font-semibold text-[#183D32]">
                      Payment Details
                    </h3>

                    {!isSaleRequest ? (
                      <p className="mt-3 text-sm font-medium text-gray-600">
                        No Payment Required - Free Donation
                      </p>
                    ) : canSelectPayment ? (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600">
                          Your request has been accepted! Please choose
                          your payment method.
                        </p>

                        <select
                          value={selectedMethods[request._id] || ""}
                          onChange={(e) =>
                            handlePaymentMethodChange(
                              request._id,
                              e.target.value
                            )
                          }
                          className="mt-3 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
                        >
                          <option value="">
                            Select Payment Method
                          </option>

                          <option value="cash_on_collection">
                            Cash on Collection
                          </option>

                          <option value="bank_transfer">
                            Bank Transfer
                          </option>
                        </select>

                        {paymentErrors[request._id] && (
                          <p className="mt-2 text-sm text-red-600">
                            {paymentErrors[request._id]}
                          </p>
                        )}

                        <button
                          onClick={() =>
                            handleSavePaymentMethod(request._id)
                          }
                          disabled={savingRequestId === request._id}
                          className="mt-3 w-full rounded-lg bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {savingRequestId === request._id
                            ? "Saving..."
                            : "Save Payment Method"}
                        </button>
                      </div>
                    ) : request.status === "pending" ? (
                      <p className="mt-3 text-sm text-gray-600">
                        Payment method can be selected after the farmer
                        accepts your request.
                      </p>
                    ) : request.status === "rejected" ? (
                      <p className="mt-3 text-sm text-gray-600">
                        No payment is required for this rejected request.
                      </p>
                    ) : (
                      <>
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
                      </>
                    )}
                  </div>

                  {/* Request Status */}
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
