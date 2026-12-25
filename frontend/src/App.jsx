
function App() {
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
    <div className="min-h-screen bg-[#FAF9F0] text-[#183D32]">

      {/* Page Container */}
      <div className="mx-auto max-w-[1700px] px-4 py-4 sm:px-6">

        {/* Navigation */}
        <nav className="relative z-20 flex flex-wrap items-center justify-between gap-4 rounded-[25px] border border-white bg-white/90 px-5 py-5 shadow-sm backdrop-blur-md md:px-10">

          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Farm<span className="font-serif text-[#78A64A]">Rescue</span>
          </h1>

          <div className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
            <a href="#" className="border-b-2 border-[#24733B] pb-2 text-[#24733B]">
              Home
            </a>
            <a href="#" className="transition hover:text-[#78A64A]">
              Browse Produce
            </a>
            <a href="#" className="transition hover:text-[#78A64A]">
              Categories
            </a>
            <a href="#" className="transition hover:text-[#78A64A]">
              How It Works
            </a>
            <a href="#" className="transition hover:text-[#78A64A]">
              About
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden rounded-full px-5 py-3 font-medium transition hover:bg-[#F0F4E7] sm:block">
              Login
            </button>

            <button className="rounded-full bg-[#197332] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#125724]">
              Get Started →
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main
          className="relative mt-3 min-h-[620px] overflow-hidden rounded-[28px] bg-cover bg-center bg-no-repeat md:min-h-[720px]"
          style={{
            backgroundImage: "url('/farmrescue-hero.png')",
          }}
        >

          {/* Soft overlay */}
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

              {/* Buttons */}
              <div className="mt-9 flex flex-wrap gap-4">

                <button className="rounded-full bg-[#197332] px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#125724]">
                  Explore Produce →
                </button>

                <button className="rounded-full bg-[#F2B923] px-8 py-4 font-semibold text-[#26351E] shadow-md transition hover:-translate-y-1 hover:bg-[#E5A913]">
                  Join as a Farmer →
                </button>

              </div>

              <p className="mt-9 text-sm font-medium text-[#66705D]">
                Supporting Farmers  •  Reducing Waste  •  Feeding Communities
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

        <div className="h-10"></div>

      </div>
    </div>
  );
}

export default App;
