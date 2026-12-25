function App() {
  return (
    <div className="min-h-screen bg-[#F4F0E5] text-[#292D27]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <h1 className="text-2xl font-bold text-[#183D32]">
          FarmRescue<span className="text-[#E6A75B]">.</span>
        </h1>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#" className="hover:text-[#71966B]">Home</a>
          <a href="#" className="hover:text-[#71966B]">Browse Produce</a>
          <a href="#" className="hover:text-[#71966B]">How It Works</a>
          <a href="#" className="hover:text-[#71966B]">About</a>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full px-5 py-2 font-medium md:block">
            Login
          </button>
          <button className="rounded-full bg-[#183D32] px-5 py-2 text-white hover:bg-[#285747]">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-16 md:py-24">
        <div>
          <p className="mb-5 font-semibold uppercase tracking-[0.2em] text-[#71966B]">
            Fresh food. Better future.
          </p>

          <h2 className="text-5xl leading-tight font-bold text-[#183D32] md:text-7xl">
            Good food deserves a second chance.
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
            Connecting farmers with communities to share fresh surplus
            produce, reduce food waste, and create a better future.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button className="rounded-full bg-[#183D32] px-7 py-4 font-semibold text-white hover:bg-[#285747]">
              Explore Produce →
            </button>

            <button className="rounded-full border border-[#183D32] px-7 py-4 font-semibold text-[#183D32] hover:bg-[#183D32] hover:text-white">
              Join as a Farmer
            </button>
          </div>

          <p className="mt-10 text-sm text-gray-500">
            Supporting farmers • Reducing waste • Feeding communities
          </p>
        </div>

        {/* Hero Visual */}
        <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#DCE5D5] p-8 md:min-h-[500px]">
          <div className="absolute -top-16 -right-10 h-64 w-64 rounded-full bg-[#B8CBAE]" />
          <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-[#E6A75B]/40" />

          <div className="relative text-center">
            <div className="text-9xl">🥬</div>
            <p className="mt-5 text-2xl font-bold text-[#183D32]">
              Fresh from the farm
            </p>
            <p className="mt-2 text-gray-600">
              Every harvest has value.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App