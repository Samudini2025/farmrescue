import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await API.post("/users/login", {
        email,
        password,
      });

      const { token, user } = response.data;

      // Save login details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful!");

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful!");

      /*if (user.role === "farmer") {
        navigate("/farmer-dashboard");
      } else if (user.role === "buyer") {
        navigate("/buyer-dashboard");
      } else {
        navigate("/");
      }*/
      navigate("/");

    } catch (err) {
      console.log("LOGIN ERROR:", err);
      console.log("ERROR RESPONSE:", err.response?.data);
      console.log("ERROR STATUS:", err.response?.status);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#FAF9F0] flex items-center justify-center px-4 py-10"
      style={{
        backgroundImage: "url('/bg-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 sm:p-10">

        <Link to="/" className="text-2xl font-bold text-[#183D32]">
          FarmRescue<span className="text-[#E9A51B]">.</span>
        </Link>

        <div className="mt-8 mb-7">
          <h1 className="text-3xl font-bold text-[#183D32]">
            Welcome Back!
          </h1>
          <p className="text-gray-500 mt-2">
            Login to continue to FarmRescue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#197332]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-[#197332]"
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#197332] hover:bg-[#183D32] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center text-gray-500 text-sm mt-7">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#197332] font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-gray-500 hover:text-[#197332]">
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;