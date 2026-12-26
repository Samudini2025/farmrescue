
import { Link } from "react-router-dom";

function FarmerDashboard() {
  const dashboardItems = [
    {
      title: "Add Food Listing",
      description: "Add your surplus fruits and vegetables.",
      icon: "➕",
      link: "/create-listing",
      button: "Add Produce",
    },
    {
      title: "My Listings",
      description: "View and manage your food listings.",
      icon: "🥕",
      link: "/my-listings",
      button: "View Listings",
    },
    {
      title: "Buyer Requests",
      description: "Manage requests received from buyers.",
      icon: "📩",
      link: "/farmer-requests",
      button: "View Requests",
    },
    {
      title: "My Profile",
      description: "View your account information.",
      icon: "👤",
      link: "/profile",
      button: "View Profile",
    },
  ];

  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="min-h-screen bg-[#FAF9F0] px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Welcome Section */}
        <div className="rounded-2xl bg-[#183D32] p-8 text-center text-white md:p-12">
          <p className="text-sm font-medium text-green-200">
            FARMRESCUE FARMER PANEL
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome, {user?.name || "Farmer"}!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-center text-green-100">
            Manage your produce, connect with buyers, and reduce food waste
            through FarmRescue.
          </p>

          
        </div>

        {/* Dashboard Heading */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-[#183D32]">
            Manage Your Farm
          </h2>

          <p className="mt-2 text-gray-600">
            Choose an option to manage your FarmRescue activities.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-3xl">
                {item.icon}
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#183D32]">
                {item.title}
              </h3>

              <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                {item.description}
              </p>

              <Link
                to={item.link}
                className="mt-5 inline-block font-semibold text-green-700 hover:text-green-900"
              >
                {item.button} →
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Information */}
        <div className="mt-10 rounded-2xl border border-green-100 bg-green-50 p-6">
          <h3 className="font-bold text-[#183D32]">
            Thank you for supporting local communities!
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Every produce listing helps reduce agricultural waste and
            connects fresh food with people who need it.
          </p>
        </div>

      </div>
    </div>
  );
}

export default FarmerDashboard;
