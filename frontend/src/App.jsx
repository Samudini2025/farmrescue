
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom"

import BrowseProduce from "./pages/BrowseProduce"
import ProductDetails from "./pages/ProductDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"
import CreateListing from "./pages/CreateListing"
import MyRequests from "./pages/MyRequests"
import FarmerRequests from "./pages/FarmerRequests"
import FarmerDashboard from "./pages/FarmerDashboard"
import MyListings from "./pages/MyListings"
import Profile from "./pages/Profile"
import BuyerDashboard from "./pages/BuyerDashboard"

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMenuOpen(false);
    navigate("/");
  };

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

  const products = [
    {
      name: "Fresh Carrots",
      category: "Vegetables",
      type: "For Sale",
      icon: "🥕",
      color: "bg-orange-50",
    },
    {
      name: "Fresh Tomatoes",
      category: "Vegetables",
      type: "For Donation",
      icon: "🍅",
      color: "bg-red-50",
    },
    {
      name: "Fresh Bananas",
      category: "Fruits",
      type: "For Sale",
      icon: "🍌",
      color: "bg-yellow-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F0] text-[#183D32]">
      {/* Page Container */}
      <div className="mx-auto max-w-[1700px] px-4 py-4 sm:px-6">

        {/* Navigation */}
        <nav className="relative z-20 rounded-[25px] border border-white bg-white/95 px-5 py-5 shadow-sm backdrop-blur-md md:px-10">
          {/* Main Navigation Row */}
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold tracking-tight md:text-3xl">
              Farm<span className="font-serif text-[#78A64A]">Rescue</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
              <Link to="/" className="transition hover:text-[#78A64A]">
                Home
              </Link>
              <Link to="/browse" className="transition hover:text-[#78A64A]">
                Browse Produce
              </Link>

              {user?.role === "farmer" && (
                <>
                  <Link to="/create-listing" className="transition hover:text-[#78A64A]">
                    Create Listing
                  </Link>
                  <Link to="/farmer-dashboard" className="transition hover:text-[#78A64A]">
                    Farmer Dashboard
                  </Link>
                </>
              )}

              {user?.role === "buyer" && (
                <>
                  <Link to="/buyer-dashboard" className="transition hover:text-[#78A64A]">
                    Buyer Dashboard
                  </Link>
                  <Link to="/my-requests" className="transition hover:text-[#78A64A]">
                    My Requests
                  </Link>
                </>
              )}

              {!user && (
                <>
                  <a href="#" className="transition hover:text-[#78A64A]">Categories</a>
                  <a href="#" className="transition hover:text-[#78A64A]">How It Works</a>
                  <a href="#" className="transition hover:text-[#78A64A]">About</a>
                </>
              )}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden items-center gap-3 lg:flex">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="rounded-full bg-[#197332] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#125724]"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-full px-5 py-3 font-medium transition hover:bg-[#F0F4E7]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="rounded-full bg-[#197332] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#125724]"
                  >
                    Get Started →
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF4DF] text-2xl text-[#183D32] lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          {menuOpen && (
            <div className="mt-5 flex flex-col gap-4 border-t border-gray-100 pt-5 lg:hidden">
              <Link to="/" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">
                Home
              </Link>
              <Link to="/browse" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">
                Browse Produce
              </Link>

              {user?.role === "farmer" && (
                <>
                  <Link to="/farmer-dashboard" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">
                    Farmer Dashboard
                  </Link>
                  <Link to="/create-listing" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">
                    Create Listing
                  </Link>
                </>
              )}

              {user?.role === "buyer" && (
                <>
                  <Link to="/buyer-dashboard" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">
                    Buyer Dashboard
                  </Link>
                  <Link to="/my-requests" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">
                    My Requests
                  </Link>
                </>
              )}

              {!user && (
                <>
                  <a href="#" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">Categories</a>
                  <a href="#" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">How It Works</a>
                  <a href="#" onClick={() => setMenuOpen(false)} className="font-medium hover:text-[#78A64A]">About</a>
                </>
              )}

              <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-4">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="rounded-full bg-[#197332] px-6 py-3 font-semibold text-white"
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full px-5 py-3 font-medium hover:bg-[#F0F4E7]"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="rounded-full bg-[#197332] px-6 py-3 font-semibold text-white"
                    >
                      Get Started →
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </nav>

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
                  to="/login"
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
        
        
        {/*About FarmRescue Section */}
        <section className="bg-[#F4F0E5] px-6 py-20 md:px-12 lg:px-20">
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

              <button className="mt-8 rounded-full bg-[#197332] px-8 py-3 font-semibold text-white transition hover:bg-[#125724]">
                Learn More →
              </button>
            </div>

            {/* Right Content */}
            <div className="relative">
              <div className="flex min-h-[350px] items-center justify-center rounded-3xl bg-[#E4EBD9] p-8">
                <div className="text-center">
                  <span className="text-9xl">🌱</span>

                  <h3 className="mt-6 font-serif text-2xl font-bold text-[#183D32]">
                    Growing Together
                  </h3>

                  <p className="mt-2 text-gray-600">
                    Supporting farmers. Sharing fresh food.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        <div className="h-10"></div>
      </div>

      {/* Footer Section */}
      <footer className="bg-[#183D32] px-6 pt-16 text-white md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="font-serif text-3xl font-bold">
              Farm<span className="text-[#B7D68A]">Rescue</span>
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300">
              Connecting farmers and communities to share fresh produce
              and reduce agricultural food waste.
            </p>

            <p className="mt-5 text-sm text-[#B7D68A]">
              🌱 Supporting sustainable agriculture
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/" className="transition hover:text-[#B7D68A]">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/browse" className="transition hover:text-[#B7D68A]">
                  Browse Produce
                </Link>
              </li>

              <li>
                <a href="#" className="transition hover:text-[#B7D68A]">
                  How It Works
                </a>
              </li>

              <li>
                <a href="#" className="transition hover:text-[#B7D68A]">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              For Users
            </h3>

            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link to="/login" className="transition hover:text-[#B7D68A]">
                  Join as a Farmer
                </Link>
              </li>

              <li>
                <Link to="/browse" className="transition hover:text-[#B7D68A]">
                  Find Fresh Produce
                </Link>
              </li>

              <li>
                <Link to="/login" className="transition hover:text-[#B7D68A]">
                  Login
                </Link>
              </li>

              <li>
                <Link to="/login" className="transition hover:text-[#B7D68A]">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-bold">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm text-gray-300">
              <li>📍 Sri Lanka</li>
              <li>✉️ support@farmrescue.com</li>
              <li>🌐 FarmRescue Platform</li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 py-6 text-center">
          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} FarmRescue. All rights reserved.
          </p>

          <p className="mt-2 text-xs text-gray-400">
            Fresh Food. Less Waste. Better Future. 🌱
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
