import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Login() {
  const { login, logout, user } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const redirectTo = location.state?.from || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 4) {
      setError("Please enter a valid email and password (at least 4 characters).");
      return;
    }

    setError("");
    login(email, password);
    navigate(redirectTo);
  };

  if (user) {
    return (
      <main className="max-w-md mx-auto px-5 py-24 text-center">
        <p className="text-xs tracking-[3px] text-[#a17d4d] mb-3">
          MEMBER ACCOUNT
        </p>
        <h1 className="font-serif text-4xl text-[#24231f] mb-3">
          Welcome, {user.name}
        </h1>
        <p className="text-sm text-gray-500 mb-8">{user.email}</p>

        <div className="flex flex-col gap-3">
          <Link
            to="/shop"
            style={{ backgroundColor: "#24231f", color: "#ffffff" }}
            className="w-full py-4 text-xs tracking-widest hover:opacity-90 transition"
          >
            EXPLORE COLLECTION
          </Link>

          <button
            type="button"
            onClick={logout}
            className="w-full border border-gray-300 py-3.5 text-xs tracking-widest text-[#24231f] hover:border-black transition"
          >
            SIGN OUT
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-md mx-auto px-5 py-20">
      <div className="text-center mb-10">
        <p className="text-xs tracking-[3px] text-[#a17d4d] mb-3">
          OUDÉ ACCOUNT
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#24231f]">
          Sign In
        </h1>
        <p className="text-sm text-gray-500 mt-3">
          Enter your email and password to access your account.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 p-7 md:p-8 space-y-5"
      >
        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-3">
            {error}
          </p>
        )}

        <div>
          <label
            htmlFor="email"
            className="block text-xs tracking-widest text-gray-600 mb-2"
          >
            EMAIL ADDRESS
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#24231f]"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-xs tracking-widest text-gray-600 mb-2"
          >
            PASSWORD
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#24231f]"
          />
        </div>

        <button
          type="submit"
          style={{ backgroundColor: "#24231f", color: "#ffffff" }}
          className="w-full py-4 text-xs tracking-widest font-medium hover:opacity-90 transition mt-2"
        >
          SIGN IN
        </button>
      </form>
    </main>
  );
}