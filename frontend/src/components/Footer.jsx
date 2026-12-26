
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-10 bg-[#183D32] px-6 py-8 text-white md:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-7 md:grid-cols-4">

        {/* Brand */}
        <div>
          <Link to="/" className="text-2xl font-bold tracking-tight">
            Farm<span className="font-serif text-[#78A64A]">Rescue</span>
          </Link>

          <p className="mt-3 max-w-xs text-sm leading-6 text-gray-300">
            Connecting farmers with communities to reduce food waste
            and make fresh produce accessible to everyone.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-3 text-base font-semibold">Quick Links</h3>

          <div className="flex flex-col gap-2 text-sm text-gray-300">
            <Link to="/" className="transition hover:text-[#78A64A]">Home</Link>
            <Link to="/browse" className="transition hover:text-[#78A64A]">Browse Produce</Link>
            <Link to="/how-it-works" className="transition hover:text-[#78A64A]">How It Works</Link>
            <Link to="/#about" className="transition hover:text-[#78A64A]">About FarmRescue</Link>
          </div>
        </div>

        {/* For Users */}
        <div>
          <h3 className="mb-3 text-base font-semibold">For Users</h3>

          <div className="flex flex-col gap-2 text-sm text-gray-300">
            <Link to="/register" className="transition hover:text-[#78A64A]">Join as a Farmer</Link>
            <Link to="/register" className="transition hover:text-[#78A64A]">Join as a Buyer</Link>
            <Link to="/login" className="transition hover:text-[#78A64A]">Login</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-3 text-base font-semibold">Contact Us</h3>

          <div className="flex flex-col gap-2 text-sm text-gray-300">
            <p>FarmRescue Platform</p>
            <p>Sri Lanka</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-7 max-w-[1400px] border-t border-white/20 pt-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} FarmRescue. All rights reserved.
      </div>
    </footer>
  );
}
