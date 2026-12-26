
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import BrowseProduce from "./pages/BrowseProduce";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateListing from "./pages/CreateListing";
import MyRequests from "./pages/MyRequests";
import FarmerRequests from "./pages/FarmerRequests";
import FarmerDashboard from "./pages/FarmerDashboard";
import MyListings from "./pages/MyListings";
import Profile from "./pages/Profile";
import BuyerDashboard from "./pages/BuyerDashboard";
import HowItWorks from "./pages/HowItWorks";
import About from "./pages/About";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminFoodListings from "./pages/AdminFoodListings";
import AdminRequests from "./pages/AdminRequests";

// Get Stored User
function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

// Admin Route Protection
function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = getStoredUser();

  if (!token || user?.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Home Page
function Home() {
  const features = [
    {
      icon: "🌿",
      title: "Support Local Farmers",
      description: "Helping farmers find value in every harvest",
    },
    {
      icon: "🛒",
      title: "Fresh Produce",
      description: "Discover fresh fruits and vegetables",
    },
    {
      icon: "♻️",
      title: "Reduce Food Waste",
      description: "Give surplus food a second chance",
    },
    {
      icon: "🤝",
      title: "Community Sharing",
      description: "Connecting farmers with communities",
    },
  ];

  return (
    <div className="mx-auto max-w-[1700px] px-4 py-4 sm:px-6">

      {/* Hero Section */}
      <main
        className="relative mt-3 min-h-[620px] overflow-hidden rounded-[28px] bg-cover bg-center bg-no-repeat md:min-h-[720px]"
        style={{
          backgroundImage: "url('/farmrescue-hero.png')",
        }}
      >
        {/* Soft Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF3]/95 via-[#FFFDF3]/35 to-transparent"></div>

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-[620px] items-center px-7 py-16 md:min-h-[720px] md:px-16">
          <div className="max-w-[620px]">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#EAF3D9] px-5 py-3 text-sm font-semibold text-[#276B37]">
              Fresh Food... Better Future...
            </div>

            <h2 className="font-serif text-5xl leading-[1.12] font-bold tracking-tight text-[#172D1D] sm:text-6xl lg:text-[76px]">
              Fresh From{" "}
              <span className="text-[#21803B]">Farmers,</span>
              <br />
              Shared With{" "}
              <span className="text-[#21803B]">Everyone.</span>
            </h2>

            <p className="mt-7 max-w-[500px] text-lg leading-8 text-[#62675D]">
              Discover fresh surplus fruits and vegetables directly
              from local farmers. Support farming communities,
              reduce food waste, and give every harvest a new purpose.
            </p>

            {/* Hero Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/browse"
                className="rounded-full bg-[#197332] px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#125724]"
              >
                Explore Produce →
              </Link>

              <Link
                to="/register"
                className="rounded-full bg-[#F2B923] px-8 py-4 font-semibold text-[#26351E] shadow-md transition hover:-translate-y-1 hover:bg-[#E5A913]"
              >
                Join as a Farmer →
              </Link>
            </div>

            <p className="mt-9 text-sm font-medium text-[#66705D]">
              Supporting Farmers • Reducing Waste • Feeding Communities
            </p>

          </div>
        </div>
      </main>

      {/* Benefits Bar */}
      <section className="relative z-10 mx-8 -mt-10 grid gap-5 rounded-3xl border border-white bg-white/95 px-6 py-7 shadow-xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex items-center gap-4 border-gray-100 lg:border-r lg:px-3 last:border-0"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#EDF4DF] text-2xl">
              {feature.icon}
            </div>

            <div>
              <h3 className="font-bold text-[#183D32]">
                {feature.title}
              </h3>

              <p className="mt-1 text-sm leading-5 text-gray-500">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* About FarmRescue Section */}
      <section
        id="about"
        className="mt-16 bg-[#F4F0E5] px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          {/* Left Content */}
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#78A64A]">
              About FarmRescue
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-[#183D32] md:text-5xl">
              Together, We Can
              <span className="text-[#78A64A]"> Reduce Food Waste</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              FarmRescue is a platform that connects local farmers with communities
              to share surplus fruits and vegetables.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Farmers can sell or donate their extra harvest, while buyers and
              donation recipients can find fresh produce easily.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-block rounded-full bg-[#197332] px-8 py-3 font-semibold text-white transition hover:bg-[#125724]"
            >
              Learn More →
            </Link>
          </div>

          {/* Right Content - Farmer Image */}
          <div className="relative">
            <img
              src="/farmrescue-hero-farmer.png"
              alt="Local farmer holding freshly harvested vegetables"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[430px]"
            />

            {/* Floating Information Card */}
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-lg backdrop-blur-sm md:left-10 md:right-10">
              <p className="font-serif text-xl font-bold text-[#183D32]">
                Growing Together
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Supporting farmers. Sharing fresh food. Reducing waste.
              </p>
            </div>
          </div>

        </div>
      </section>

      <div className="h-10"></div>
    </div>
  );
}

// Common Layout
function Layout() {
  const location = useLocation();

  const hideNavFooter =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div className="min-h-screen bg-[#FAF9F0] text-[#183D32]">

      {/* Common Navbar */}
      {!hideNavFooter && (
        <div className="mx-auto max-w-[1700px] px-4 pt-4 sm:px-6">
          <Navbar />
        </div>
      )}

      {/* Website Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<BrowseProduce />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/create-listing" element={<CreateListing />} />
        <Route path="/my-requests" element={<MyRequests />} />
        <Route path="/farmer-requests" element={<FarmerRequests />} />

        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
        <Route path="/buyer-dashboard" element={<BuyerDashboard />} />

        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/profile" element={<Profile />} />

        {/* Admin Protected Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin-users"
          element={
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          }
        />

        <Route
          path="/admin-food-listings"
          element={
            <AdminRoute>
              <AdminFoodListings />
            </AdminRoute>
          }
        />

        <Route
          path="/admin-requests"
          element={
            <AdminRoute>
              <AdminRequests />
            </AdminRoute>
          }
        />

        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
      </Routes>

      {/* Common Footer */}
      {!hideNavFooter && <Footer />}

    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
