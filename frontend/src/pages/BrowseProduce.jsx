
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function BrowseProduce() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Products from Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await API.get("/food-listings");

        setProducts(response.data.listings || []);
        setError("");
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setError("Failed to load produce. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter Products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = (product.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesLocation =
      location === "All" ||
      (product.location || "").toLowerCase() === location.toLowerCase();

    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F0]">
      {/* Header */}
      <header className="bg-white px-6 py-5 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-[#197332]">
            🌿 FarmRescue
          </Link>

          <Link
            to="/"
            className="font-medium text-[#183D32] hover:text-[#197332]"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Page Heading */}
      <section className="px-6 py-12 text-center">
        <p className="mb-3 font-semibold text-[#71966B]">
          FRESH FROM LOCAL FARMERS
        </p>

        <h1 className="text-3xl font-bold text-[#183D32] sm:text-5xl">
          Browse Fresh Produce
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          Discover fresh fruits and vegetables directly from local farmers.
          Buy fresh or receive free donations.
        </p>
      </section>

      {/* Search and Filters */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3">
          <input
            type="text"
            placeholder="Search produce..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#197332]"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#197332]"
          >
            <option value="All">All Categories</option>
            <option value="Fruits">Fruits</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#197332]"
          >
            <option value="All">All Locations</option>
            <option value="Vavuniya">Vavuniya</option>
            <option value="Jaffna">Jaffna</option>
            <option value="Kandy">Kandy</option>
            <option value="Colombo">Colombo</option>
          </select>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#183D32]">
            Available Produce
          </h2>

          <p className="text-sm text-gray-500">
            {filteredProducts.length} products found
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-12 text-center text-gray-500">
            Loading fresh produce...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-12 text-center text-red-600">
            {error}
          </p>
        )}

        {/* Product Cards */}
        {!loading && !error && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Product Image */}
                  <div className="h-48 overflow-hidden bg-[#F4F0E5]">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-gray-400">
                        No Image Available
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    {/* Category and Listing Type */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#EAF3E8] px-3 py-1 text-xs font-semibold text-[#197332]">
                        {product.category}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          product.listingType === "sale"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {product.listingType === "sale"
                          ? "Sale"
                          : "Free Donation"}
                      </span>
                    </div>

                    {/* Product Name */}
                    <h3 className="text-xl font-bold text-[#183D32]">
                      {product.title}
                    </h3>

                    {/* Location */}
                    <p className="mt-2 text-sm text-gray-500">
                      📍 {product.location}
                    </p>

                    {/* Price */}
                    <div className="mt-4 border-t border-gray-100 pt-4">
                      <p className="text-xl font-bold text-[#197332]">
                        {product.listingType === "donation"
                          ? "FREE"
                          : `Rs. ${product.price} / ${product.unit}`}
                      </p>

                      {/* View Details */}
                      <Link
                        to={`/product/${product._id}`}
                        className="mt-4 block w-full rounded-full bg-[#197332] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#183D32]"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Products */}
            {filteredProducts.length === 0 && (
              <p className="py-12 text-center text-gray-500">
                No produce found. Try another search.
              </p>
            )}
          </>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#183D32] px-6 py-6 text-center text-sm text-white">
        © 2026 FarmRescue. Growing Together, Reducing Waste.
      </footer>
    </div>
  );
}

export default BrowseProduce;
