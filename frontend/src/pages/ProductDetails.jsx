
import { useParams, Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 150,
    unit: "kg",
    location: "Vavuniya",
    type: "Sale",
    image: "/images/carrots.jpg",
    quantity: 18,
    description: "Fresh and healthy carrots directly from local farmers.",
    farmerName: "Sample Farmer",
    farmerPhone: "",
    farmerLocation: "Vavuniya",
  },
  {
    id: 2,
    name: "Fresh Bananas",
    category: "Fruits",
    price: 0,
    unit: "kg",
    location: "Jaffna",
    type: "Free Donation",
    image: "/images/bananas.jpg",
    quantity: 25,
    description: "Fresh ripe bananas available for free donation.",
    farmerName: "Sample Farmer",
    farmerPhone: "",
    farmerLocation: "Vavuniya",
  },
  {
    id: 3,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 200,
    unit: "kg",
    location: "Kandy",
    type: "Sale",
    image: "/images/tomatoes.jpg",
    quantity: 12,
    description: "Fresh red tomatoes harvested from a local farm.",
    farmerName: "Sample Farmer",
    farmerPhone: "",
    farmerLocation: "Vavuniya",
  },
  {
    id: 4,
    name: "Fresh Mangoes",
    category: "Fruits",
    price: 0,
    unit: "kg",
    location: "Vavuniya",
    type: "Free Donation",
    image: "/images/mangoes.jpg",
    quantity: 20,
    description: "Fresh mangoes shared by local farmers.",
    farmerName: "Sample Farmer",
    farmerPhone: "",
    farmerLocation: "Vavuniya",
  },
  {
    id: 5,
    name: "Green Cabbage",
    category: "Vegetables",
    price: 180,
    unit: "kg",
    location: "Colombo",
    type: "Sale",
    image: "/images/cabbage.jpg",
    quantity: 15,
    description: "Fresh green cabbage with good quality.",
    farmerName: "Sample Farmer",
    farmerPhone: "",
    farmerLocation: "Vavuniya",
  },
  {
    id: 6,
    name: "Fresh Oranges",
    category: "Fruits",
    price: 250,
    unit: "kg",
    location: "Kandy",
    type: "Sale",
    image: "/images/oranges.jpg",
    quantity: 30,
    description: "Fresh juicy oranges from local farmers.",
    farmerName: "Sample Farmer",
    farmerPhone: "",
    farmerLocation: "Vavuniya",
  },
];

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF9F0] p-10 text-center">
        <h1 className="text-2xl font-bold text-[#183D32]">
          Product Not Found
        </h1>
        <Link
          to="/browse"
          className="mt-5 inline-block text-[#197332] underline"
        >
          Back to Browse Produce
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F0]">
      <header className="bg-white px-6 py-5 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-[#197332]">
            🌿 FarmRescue
          </Link>

          <Link
            to="/browse"
            className="font-medium text-[#183D32] hover:text-[#197332]"
          >
            ← Back to Produce
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="overflow-hidden rounded-2xl bg-[#F4F0E5]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-5 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#EAF3E8] px-4 py-2 text-sm font-semibold text-[#197332]">
                {product.category}
              </span>

              <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-800">
                {product.type}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-[#183D32] md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-5 text-3xl font-bold text-[#197332]">
              {product.price === 0
                ? "FREE"
                : `Rs. ${product.price} / ${product.unit}`}
            </p>

            <div className="mt-8 space-y-4 border-t border-gray-100 pt-6 text-gray-600">
              <p>📍 Location: {product.location}</p>
              <p>📦 Available Quantity: {product.quantity} {product.unit}</p>
              <p>🌱 Listing Type: {product.type}</p>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-bold text-[#183D32]">
                Product Description
              </h2>
              <p className="mt-3 leading-7 text-gray-600">
                {product.description}
              </p>
            </div>
         {/* Farmer Information */}
            <div className="mt-8 rounded-2xl bg-[#F4F0E5] p-6">
                <h2 className="mb-4 text-xl font-bold text-[#183D32]">
                    Farmer Information
                </h2>

            <p className="mb-2 text-gray-700">
            <strong>Farmer Name:</strong> {product.farmerName}
            </p>

            <p className="text-gray-700">
            <strong>Location:</strong> {product.farmerLocation}
            </p>

            <button
                onClick={() => alert("Farmer contact details will be available soon!")}
                className="mt-5 rounded-full border border-[#197332] px-6 py-3 font-semibold text-[#197332] transition hover:bg-[#197332] hover:text-white"
            >
            Contact Farmer
            </button>
        </div>

        <button
            onClick={() => alert("Request feature will be available soon!")}
             className="mt-6 rounded-full bg-[#197332] px-8 py-4 font-semibold text-white transition hover:bg-[#183D32]"
        >
         Request Produce →
        </button>
            
            </div>
        </div>
      </main>

      <footer className="bg-[#183D32] px-6 py-6 text-center text-sm text-white">
        © 2026 FarmRescue. Growing Together, Reducing Waste.
      </footer>
    </div>
  );
}

export default ProductDetails;
