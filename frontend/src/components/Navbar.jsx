
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(getStoredUser);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setUser(getStoredUser());
  }, [location.pathname, location.key]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMenuOpen(false);
    navigate("/");
  };

  const navLinkClass = "transition hover:text-[#78A64A]";

  return (
    <nav className="relative z-20 rounded-[25px] border border-white bg-white/95 px-5 py-5 shadow-sm backdrop-blur-md md:px-10">

      {/* Main Navigation Row */}
      <div className="flex items-center justify-between gap-4">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight md:text-3xl"
        >
          Farm<span className="font-serif text-[#78A64A]">Rescue</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 text-[15px] font-medium lg:flex">

          {user?.role === "admin" ? (
            <>
              <Link to="/admin-dashboard" className={navLinkClass}>
                Dashboard
              </Link>

              <Link to="/admin-users" className={navLinkClass}>
                Manage Users
              </Link>

              <Link to="/admin-food-listings" className={navLinkClass}>
                Manage Listings
              </Link>

              <Link to="/admin-requests?status=pending" className={navLinkClass}>
                Manage Requests
              </Link>
            </>
          ) : (
            <>
              <Link to="/" className={navLinkClass}>
                Home
              </Link>

              <Link to="/browse" className={navLinkClass}>
                Browse Produce
              </Link>

              <Link to="/about" className={navLinkClass}>
                About Us
              </Link>

              <Link to="/how-it-works" className={navLinkClass}>
                How It Works
              </Link>

              {user?.role === "farmer" && (
                <>
                  <Link to="/create-listing" className={navLinkClass}>
                    Create Listing
                  </Link>

                  <Link to="/farmer-dashboard" className={navLinkClass}>
                    Farmer Dashboard
                  </Link>
                </>
              )}

              {user?.role === "buyer" && (
                <>
                  <Link to="/buyer-dashboard" className={navLinkClass}>
                    Buyer Dashboard
                  </Link>

                  <Link to="/my-requests" className={navLinkClass}>
                    My Requests
                  </Link>
                </>
              )}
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

          {user?.role === "admin" ? (
            <>
              <Link to="/admin-dashboard" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                Admin Dashboard
              </Link>

              <Link to="/admin-users" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                Manage Users
              </Link>

              <Link to="/admin-food-listings" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                Manage Listings
              </Link>

              <Link to="/admin-requests?status=pending" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                Manage Requests
              </Link>
            </>
          ) : (
            <>
              <Link to="/" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                Home
              </Link>

              <Link to="/browse" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                Browse Produce
              </Link>

              <Link to="/about" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                About Us
              </Link>

              <Link to="/how-it-works" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                How It Works
              </Link>

              {user?.role === "farmer" && (
                <>
                  <Link to="/farmer-dashboard" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                    Farmer Dashboard
                  </Link>

                  <Link to="/create-listing" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                    Create Listing
                  </Link>
                </>
              )}

              {user?.role === "buyer" && (
                <>
                  <Link to="/buyer-dashboard" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                    Buyer Dashboard
                  </Link>

                  <Link to="/my-requests" onClick={closeMenu} className="font-medium hover:text-[#78A64A]">
                    My Requests
                  </Link>
                </>
              )}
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
                  onClick={closeMenu}
                  className="rounded-full px-5 py-3 font-medium hover:bg-[#F0F4E7]"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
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
  );
}
