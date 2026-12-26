
import { Link } from "react-router-dom";

function BuyerDashboard() {
  const dashboardItems = [
    {
      title: "Browse Produce",
      description: "Discover fresh fruits and vegetables from local farmers.",
      icon: "🥬",
      link: "/browse",
      button: "Explore Produce",
    },
    {
      title: "My Requests",
      description: "View your produce requests and check their status.",
      icon: "📩",
      link: "/my-requests",
      button: "View Requests",
    },
    {
      title: "My Profile",
      description: "View your personal account information.",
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
            FARMRESCUE BUYER PANEL
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome, {user?.name || "Buyer"}!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-center text-green-100">
            Discover fresh local produce, connect with farmers, and support
            a sustainable community through FarmRescue.
          </p>
        </div>

        {/* Dashboard Heading */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-[#183D32]">
            Explore FarmRescue
          </h2>

          <p className="mt-2 text-gray-600">
            Choose an option to manage your FarmRescue activities.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
            Be Part of a Sustainable Community!
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            By choosing local produce, you help farmers, reduce food waste,
            and make fresh food accessible to everyone.
          </p>
        </div>

      </div>
    </div>
  );
}

export default BuyerDashboard;
