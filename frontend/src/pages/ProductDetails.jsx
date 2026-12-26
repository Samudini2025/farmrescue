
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

  // Get Product Details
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

  // Submit Produce Request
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

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAF9F0]">
        <p className="text-lg text-gray-600">
          Loading product details...
        </p>
      </div>
    );
  }

  // Error
  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#FAF9F0] px-4">
        <p className="text-red-600">
          {error || "Product not found."}
        </p>

        <Link
          to="/browse"
          className="mt-5 rounded-full bg-[#197332] px-6 py-3 font-semibold text-white hover:bg-[#183D32]"
        >
          Back to Browse Produce
        </Link>
      </div>
    );
  }

  const farmer = product.farmer || {};

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/browse"
          className="mb-6 inline-flex items-center gap-2 font-semibold text-[#197332] transition hover:text-[#183D32]"
        >
          ← Back to Browse Produce
        </Link>

        <div className="grid gap-8 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:gap-10 md:p-9">
          {/* Product Image */}
          <div>
            <div className="overflow-hidden rounded-2xl bg-[#F4F0E5]">
              <img
                src={product.imageUrl || "/images/carrots.jpg"}
                alt={product.title}
                className="h-72 w-full object-cover sm:h-96 md:h-[480px]"
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <div>
              <span className="inline-block rounded-full bg-[#EAF3E8] px-4 py-2 text-sm font-semibold capitalize text-[#197332]">
                {product.listingType === "donation"
                  ? "Free Donation"
                  : "For Sale"}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold text-[#183D32] sm:text-4xl">
              {product.title}
            </h1>

            <p className="mt-2 text-gray-500">
              {product.category}
            </p>

            <div className="mt-5">
              <p className="text-3xl font-bold text-[#197332]">
                {product.listingType === "donation"
                  ? "FREE"
                  : `Rs. ${product.price} / ${product.unit}`}
              </p>
            </div>

            <div className="my-6 border-t border-gray-100"></div>

            <div className="space-y-4 text-gray-700">
              <p>
                <strong className="text-[#183D32]">
                  Available Quantity:
                </strong>{" "}
                {product.quantity} {product.unit}
              </p>

              <p>
                <strong className="text-[#183D32]">Location:</strong>{" "}
                {product.location}
              </p>

              <p>
                <strong className="text-[#183D32]">Expiry Date:</strong>{" "}
                {new Date(product.expiryDate).toLocaleDateString()}
              </p>

              <div>
                <strong className="text-[#183D32]">Description:</strong>
                <p className="mt-2 leading-7 text-gray-600">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Farmer Information */}
            <div className="mt-8 rounded-2xl bg-[#F4F7F0] p-5">
              <h2 className="mb-4 text-xl font-bold text-[#183D32]">
                Farmer Information
              </h2>

              <p className="text-gray-700">
                <strong>Name:</strong> {farmer.name || "Not available"}
              </p>

              <p className="mt-2 text-gray-700">
                <strong>Location:</strong>{" "}
                {farmer.address || farmer.location || "Not available"}
              </p>

              <p className="mt-2 text-gray-700">
                <strong>Phone:</strong> {farmer.phone || "Not available"}
              </p>

              {farmer.phone && (
                <a
                  href={`tel:${farmer.phone}`}
                  className="mt-4 inline-block font-semibold text-[#197332] hover:underline"
                >
                  Contact Farmer →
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
              className="mt-7 w-full rounded-full bg-[#197332] px-6 py-4 font-semibold text-white transition hover:bg-[#183D32]"
            >
              {showRequestForm ? "Close Request Form" : "Request Produce →"}
            </button>
          </div>
        </div>

        {/* Request Form */}
        {showRequestForm && (
          <div className="mx-auto mt-8 max-w-2xl rounded-3xl bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold text-[#183D32]">
              Request This Produce
            </h2>

            <p className="mt-2 text-gray-600">{product.title}</p>

            <p className="mt-1 text-sm text-gray-500">
              Available: {product.quantity} {product.unit}
            </p>

            <form
              onSubmit={handleRequestSubmit}
              className="mt-6 space-y-5"
            >
              {/* Request Quantity */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Request Quantity
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="any"
                  max={product.quantity}
                  required
                  value={requestQuantity}
                  onChange={(e) => setRequestQuantity(e.target.value)}
                  placeholder={`Enter quantity (${product.unit})`}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#197332]"
                />
              </div>

              {/* Payment Information */}
              <div className="rounded-xl bg-[#F4F7F0] p-4 text-sm leading-6 text-gray-700">
                {product.listingType === "sale" ? (
                  <>
                    <strong className="text-[#183D32]">
                      Payment Information
                    </strong>
                    <p className="mt-1">
                      No payment is required when submitting your request.
                      If the farmer accepts your request, you can choose a
                      payment method and complete the payment later.
                    </p>
                  </>
                ) : (
                  <>
                    <strong className="text-[#183D32]">
                      Free Donation
                    </strong>
                    <p className="mt-1">
                      This is a free donation. No payment is required.
                    </p>
                  </>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Message (Optional)
                </label>

                <textarea
                  rows="3"
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  placeholder="Write a message to the farmer..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#197332]"
                />
              </div>

              {/* Error Message */}
              {requestError && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {requestError}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={requestLoading}
                className="w-full rounded-full bg-[#197332] px-5 py-3 font-semibold text-white transition hover:bg-[#183D32] disabled:cursor-not-allowed disabled:opacity-60"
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
