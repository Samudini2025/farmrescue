
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api/axios";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestQuantity, setRequestQuantity] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");

  // Get product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await API.get(`/food-listings/${id}`);
        setProduct(response.data.listing);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Submit produce request
  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setRequestError("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token || user?.role !== "buyer") {
      setRequestError("Please login with a buyer account.");
      return;
    }

    if (
      !requestQuantity ||
      Number(requestQuantity) <= 0 ||
      Number(requestQuantity) > product.quantity
    ) {
      setRequestError("Please enter a valid quantity.");
      return;
    }

    setRequestLoading(true);

    try {
      await API.post(
        "/requests",
        {
          foodListingId: product._id,
          quantity: Number(requestQuantity),
          message: requestMessage,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Produce request submitted successfully!");

      setRequestQuantity("");
      setRequestMessage("");
      setShowRequestForm(false);
    } catch (err) {
      console.log("REQUEST ERROR:", err.response?.data || err);

      setRequestError(
        err.response?.data?.message ||
          "Failed to submit request. Please try again."
      );
    } finally {
      setRequestLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-600">{error || "Product not found."}</p>
        <Link to="/browse" className="mt-4 text-green-700 underline">
          Back to Browse Produce
        </Link>
      </div>
    );
  }

  const farmer = product.farmer || {};

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <Link
          to="/browse"
          className="mb-6 inline-block font-medium text-green-700 hover:underline"
        >
          ← Back to Browse Produce
        </Link>

        <div className="grid gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">

          {/* Product Image */}
          <div>
            <img
              src={product.imageUrl || "/images/carrots.jpg"}
              alt={product.title}
              className="h-80 w-full rounded-xl object-cover md:h-[450px]"
            />
          </div>

          {/* Product Information */}
          <div>
            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold capitalize text-green-800">
              {product.listingType}
            </span>

            <h1 className="mt-5 text-3xl font-bold text-gray-800">
              {product.title}
            </h1>

            <p className="mt-2 text-gray-500">{product.category}</p>

            <p className="mt-5 text-3xl font-bold text-green-700">
              {product.listingType === "donation"
                ? "Free"
                : `Rs. ${product.price} / ${product.unit}`}
            </p>

            <div className="mt-6 space-y-3 text-gray-700">
              <p>
                <strong>Available Quantity:</strong> {product.quantity}{" "}
                {product.unit}
              </p>

              <p>
                <strong>Location:</strong> {product.location}
              </p>

              <p>
                <strong>Expiry Date:</strong>{" "}
                {new Date(product.expiryDate).toLocaleDateString()}
              </p>

              <p>
                <strong>Description:</strong> {product.description}
              </p>
            </div>

            {/* Farmer Information */}
            <div className="mt-8 rounded-xl bg-[#F4F7F0] p-5">
              <h2 className="mb-3 text-xl font-bold text-gray-800">
                Farmer Information
              </h2>

              <p>
                <strong>Name:</strong> {farmer.name || "Not available"}
              </p>

              <p className="mt-2">
                <strong>Location:</strong>{" "}
                {farmer.address || farmer.location || "Not available"}
              </p>

              <p className="mt-2">
                <strong>Phone:</strong> {farmer.phone || "Not available"}
              </p>

              {farmer.phone && (
                <a
                  href={`tel:${farmer.phone}`}
                  className="mt-4 inline-block font-semibold text-green-700 hover:underline"
                >
                  Contact Farmer
                </a>
              )}
            </div>

            {/* Request Produce Button */}
            <button
              onClick={() => {
                const token = localStorage.getItem("token");
                const user = JSON.parse(
                  localStorage.getItem("user") || "null"
                );

                if (!token) {
                  alert("Please login to request produce.");
                  return;
                }

                if (user?.role !== "buyer") {
                  alert("Only buyers can request produce.");
                  return;
                }

                setRequestError("");
                setShowRequestForm(!showRequestForm);
              }}
              className="mt-7 w-full rounded-xl bg-green-700 px-6 py-4 font-semibold text-white transition hover:bg-green-800"
            >
              Request Produce →
            </button>
          </div>
        </div>

        {/* Request Form */}
        {showRequestForm && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Request This Produce
            </h2>

            <p className="mt-2 text-gray-600">{product.title}</p>

            <p className="mt-1 text-sm text-gray-500">
              Available: {product.quantity} {product.unit}
            </p>

            <form
              onSubmit={handleRequestSubmit}
              className="mt-5 space-y-4"
            >
              {/* Request Quantity */}
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Request Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  max={product.quantity}
                  required
                  value={requestQuantity}
                  onChange={(e) => setRequestQuantity(e.target.value)}
                  placeholder={`Enter quantity (${product.unit})`}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Message (Optional)
                </label>

                <textarea
                  rows="3"
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Write a message to the farmer..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                />
              </div>

              {/* Error Message */}
              {requestError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {requestError}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={requestLoading}
                className="w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {requestLoading
                  ? "Submitting Request..."
                  : "Submit Request"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
