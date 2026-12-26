
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../api/axios"

function CreateListing() {
  const [formData, setFormData] = useState({
    title: "",
    category: "Vegetables",
    description: "",
    quantity: "",
    unit: "kg",
    price: "",
    listingType: "sale",
    location: "",
    expiryDate: "",
  });

  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token) {
      setError("Please login before creating a listing.");
      return;
    }

    if (user?.role !== "farmer") {
      setError("Only farmers can create food listings.");
      return;
    }

    if (!image) {
      setError("Please select a produce image.");
      return;
    }

    setLoading(true);

    try {
      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      data.append("image", image);

      await API.post("/food-listings", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Food listing created successfully!");

      navigate("/browse");

    } catch (err) {
      console.log("CREATE LISTING ERROR:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
        "Failed to create listing. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FAF9F0] px-4 py-12"
      style={{
        backgroundImage: "url('/bg-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <p className="font-semibold text-green-700">FARMRESCUE</p>
          <h1 className="mt-2 text-3xl font-bold text-[#183D32]">
            Create Food Listing
          </h1>
          <p className="mt-2 text-gray-600">
            Share your fresh produce with your community.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl bg-white p-6 shadow-sm md:p-8"
        >
          <div>
            <label className="mb-2 block font-medium">Produce Name</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Fresh Carrots"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              >
                <option>Vegetables</option>
                <option>Fruits</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">Listing Type</label>
              <select
                name="listingType"
                value={formData.listingType}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              >
                <option value="sale">For Sale</option>
                <option value="donation">Free Donation</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your produce..."
              rows="4"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="1"
                placeholder="e.g. 20"
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Unit</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              >
                <option value="kg">Kilograms (kg)</option>
                <option value="g">Grams (g)</option>
                <option value="pieces">Pieces</option>
                <option value="bundles">Bundles</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">Price (Rs.)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              placeholder="Enter 0 for free donation"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
            <p className="mt-1 text-sm text-gray-500">
              For free donations, enter 0.
            </p>
          </div>

          <div>
            <label className="mb-2 block font-medium">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Vavuniya"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Produce Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
            />
            <p className="mt-1 text-sm text-gray-500">
              Upload a clear photo of your produce.
            </p>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#197332] py-3 font-semibold text-white transition hover:bg-[#183D32] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Listing..." : "Create Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateListing;
