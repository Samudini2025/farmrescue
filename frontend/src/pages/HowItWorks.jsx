
import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Register Your Account",
    description:
      "Create a FarmRescue account as a farmer or buyer and join our community.",
    icon: "👤",
  },
  {
    number: "02",
    title: "Share Fresh Produce",
    description:
      "Farmers can add available fruits and vegetables with photos, quantity, price and expiry date.",
    icon: "🌱",
  },
  {
    number: "03",
    title: "Find and Request Produce",
    description:
      "Buyers can browse available produce and send requests for the items they need.",
    icon: "🛒",
  },
  {
    number: "04",
    title: "Choose Payment Method",
    description:
      "For paid produce, buyers can select Cash on Collection or Bank Transfer. Donations are completely free and do not require payment.",
    icon: "💳",
  },
  {
    number: "05",
    title: "Collect and Reduce Waste",
    description:
      "Farmers review and accept requests. Buyers arrange collection and complete payment when required. Together, we reduce agricultural food waste.",
    icon: "🤝",
  },
];

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#FAF9F0] px-5 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-[#78A64A]">
            Simple Steps, Better Community
          </p>

          <h1 className="font-serif text-4xl font-bold text-[#183D32] md:text-6xl">
            How <span className="text-[#78A64A]">FarmRescue</span> Works
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Connecting farmers and buyers to share fresh produce,
            support local communities, and reduce agricultural food waste.
          </p>
        </div>

        {/* Steps */}
<div className="grid gap-7 md:grid-cols-2">
  {steps.map((step) => (
    <div
      key={step.number}
      className={`rounded-3xl border border-[#E5E9DC] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
        step.number === "05"
          ? "md:col-span-2 md:mx-auto md:w-1/2"
          : ""
      }`}
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F3D9] text-3xl">
          {step.icon}
        </span>

        <span className="font-serif text-4xl font-bold text-[#DCE8D2]">
          {step.number}
        </span>
      </div>

      <h2 className="mb-3 text-xl font-bold text-[#183D32] md:text-2xl">
        {step.title}
      </h2>

      <p className="leading-7 text-gray-600">
        {step.description}
      </p>
    </div>
  ))}
</div>

        {/* Call to Action */}
        <div className="mt-16 rounded-3xl bg-[#183D32] px-6 py-12 text-center text-white md:px-12">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Ready to Join FarmRescue?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-green-100">
            Become part of a community that supports farmers and helps reduce food waste.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-block rounded-full bg-[#E9A51B] px-8 py-4 font-bold text-[#183D32] transition hover:bg-[#F2B923]"
          >
            Get Started →
          </Link>
        </div>

        {/* Back to Home */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="font-semibold text-[#197332] hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}
