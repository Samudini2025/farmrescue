
import { Link } from "react-router-dom";

function About() {
  const values = [
    {
      icon: "🌱",
      title: "Supporting Farmers",
      description:
        "Helping local farmers find buyers and get value from their surplus harvest.",
    },
    {
      icon: "♻️",
      title: "Reducing Food Waste",
      description:
        "Giving extra fruits and vegetables a second chance instead of letting good food go to waste.",
    },
    {
      icon: "🤝",
      title: "Building Communities",
      description:
        "Connecting farmers, buyers, and donation recipients through one shared platform.",
    },
  ];

  const people = [
    {
      icon: "👩‍🌾",
      title: "Farmers",
      description:
        "Farmers can list their surplus fruits and vegetables for sale or donation.",
    },
    {
      icon: "🛒",
      title: "Buyers",
      description:
        "Households and businesses can discover and request fresh local produce.",
    },
    {
      icon: "❤️",
      title: "Donation Recipients",
      description:
        "People in need can benefit from available food donations.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F0]">

      {/* Hero Section */}
      <section
        className="relative flex min-h-[420px] items-center overflow-hidden bg-cover bg-center px-6 py-20 md:min-h-[500px] md:px-16"
        style={{
          backgroundImage: "url('/farmrescue-hero-farmer.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#183D32]/95 via-[#183D32]/75 to-[#183D32]/20"></div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#D5E8A8]">
            Get to Know Us
          </p>

          <h1 className="max-w-3xl font-serif text-4xl leading-tight font-bold text-white sm:text-5xl md:text-6xl">
            Growing Together,
            <span className="block text-[#D5E8A8]">
              Reducing Food Waste.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            Discover how FarmRescue connects farmers with communities
            to share fresh produce, support local agriculture, and
            give surplus food a new purpose.
          </p>

          <Link
            to="/browse"
            className="mt-8 inline-block rounded-full bg-[#F2B923] px-8 py-4 font-semibold text-[#26351E] shadow-lg transition hover:-translate-y-1 hover:bg-[#E5A913]"
          >
            Explore Produce →
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#78A64A]">
              Our Story
            </p>

            <h2 className="font-serif text-3xl leading-tight font-bold text-[#183D32] md:text-5xl">
              Every Harvest
              <span className="text-[#78A64A]"> Deserves Value</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Farmers work hard to grow fresh fruits and vegetables.
              However, some of their harvest may remain unsold and
              become food waste.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              FarmRescue was developed to help address this problem
              by connecting farmers with buyers and donation recipients.
              Through our platform, farmers can share their surplus
              produce by selling or donating it.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              We believe that connecting people through food can
              support farmers, reduce waste, and strengthen communities.
            </p>
          </div>

          <div className="relative">
            <img
              src="/farmrescue-our-story-farm.png"
              alt="Green vegetable farm growing fresh produce"
              className="h-[350px] w-full rounded-3xl object-cover shadow-xl md:h-[430px]"
            />

            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl bg-white p-5 shadow-lg md:left-10 md:right-10">
              <p className="font-serif text-xl font-bold text-[#183D32]">
                Fresh Food. Better Future.
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Supporting farmers and reducing agricultural food waste.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-[#F0F3E8] px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#78A64A]">
              Our Purpose
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#183D32] md:text-5xl">
              Our Mission & Vision
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Building a better connection between agriculture,
              fresh food, and communities.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            <div className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3D9] text-3xl">
                🎯
              </div>

              <h3 className="mt-6 font-serif text-2xl font-bold text-[#183D32]">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                Our mission is to reduce agricultural food waste by
                connecting farmers with buyers and donation recipients.
                We aim to help farmers gain value from surplus produce
                while making fresh food more accessible to communities.
              </p>
            </div>

            <div className="rounded-3xl bg-[#183D32] p-8 shadow-sm md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                🌍
              </div>

              <h3 className="mt-6 font-serif text-2xl font-bold text-white">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-white/80">
                Our vision is to create a sustainable community where
                surplus agricultural produce is shared responsibly,
                farmers are supported, and good food is not wasted.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#78A64A]">
              What Matters to Us
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#183D32] md:text-5xl">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-[#E8E8D9] bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EDF4DF] text-4xl">
                  {value.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#183D32]">
                  {value.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-[#F4F0E5] px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#78A64A]">
              Our Community
            </p>

            <h2 className="font-serif text-3xl font-bold text-[#183D32] md:text-5xl">
              Who We Serve
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
              FarmRescue brings different people together to make
              better use of fresh agricultural produce.
            </p>
          </div>

          {/* Community Image */}
          <div className="mb-10 overflow-hidden rounded-3xl shadow-lg">
            <img
              src="/farmrescue-community.png"
              alt="Farmers and community members sharing fresh vegetables"
              className="h-[250px] w-full object-cover md:h-[380px]"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {people.map((person) => (
              <div
                key={person.title}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3D9] text-3xl">
                  {person.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#183D32]">
                  {person.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {person.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-20 md:px-12">
        <div
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[32px] bg-cover bg-center px-7 py-14 text-center md:px-16"
          style={{
            backgroundImage: "url('/farmrescue-seedling.png')",
          }}
        >
          <div className="absolute inset-0 bg-[#183D32]/85"></div>

          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-widest text-[#D5E8A8]">
              Be Part of the Change
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-3xl leading-tight font-bold text-white md:text-5xl">
              Together, Let's Give Every Harvest a Purpose.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
              Join FarmRescue and become part of a community that
              supports farmers and helps reduce food waste.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/register"
                className="rounded-full bg-[#F2B923] px-8 py-4 font-semibold text-[#26351E] transition hover:-translate-y-1 hover:bg-[#E5A913]"
              >
                Join FarmRescue →
              </Link>

              <Link
                to="/browse"
                className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#183D32]"
              >
                Browse Produce
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
