// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";



export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      navigate("/get-quotation");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center">

      {/* LEFT GIF */}
      <div className="hidden md:flex w-1/2 bg-black flex-col items-center justify-center gap-6">
        <img
          src="https://i.pinimg.com/originals/cb/e0/5e/cbe05ed3a9d02b94b7dccb1df98a7691.gif"
          alt="Globe"
          className="w-96 h-96 object-contain"
        />
        <div className="text-center px-10">
          <h2 className="text-3xl font-bold text-[#C5A46D] mb-4">Welcome Back</h2>
          <p className="text-gray-300">
            Access your travel dashboard and continue planning your journey.
          </p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 bg-black">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-[#111] p-8 rounded-2xl shadow-xl"
        >
          <h1 className="text-3xl font-bold text-[#C5A46D] mb-6 text-center">
            Login
          </h1>

          {/* ERROR */}
          {error && (
            <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
          )}

          {/* EMAIL */}
          <div className="mb-4">
            <label className="block text-gray-400 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-black text-white border border-gray-700 focus:outline-none focus:border-[#C5A46D]"
              placeholder="Enter your email"
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-6">
            <label className="block text-gray-400 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-black text-white border border-gray-700 focus:outline-none focus:border-[#C5A46D]"
              placeholder="Enter your password"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#C5A46D] text-black py-3 rounded-lg font-semibold hover:bg-[#E6C200] transition"
          >
            Login
          </button>

          {/* EXTRA LINKS */}
          <div className="text-center mt-6 text-gray-400 text-sm">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-[#C5A46D] hover:underline">
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

