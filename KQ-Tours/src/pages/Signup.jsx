// src/pages/Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password || !formData.confirm) {
      setError("Please fill in all fields");
      return;
    }
    if (formData.password !== formData.confirm) {
      setError("Passwords do not match");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      navigate("/get-quotation");
    } catch (err) {
      setError(err.message.includes("email-already-in-use") ? "Email already in use" : "Signup failed. Try again.");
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
          <h2 className="text-3xl font-bold text-[#C5A46D] mb-4">Join KQ Tours</h2>
          <p className="text-gray-300">
            Create an account and start planning your dream journey today.
          </p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 bg-black min-h-screen">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-[#111] p-8 rounded-2xl shadow-xl"
        >
          <h1 className="text-3xl font-bold text-[#C5A46D] mb-6 text-center">
            Create Account
          </h1>

          {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}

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

          <div className="mb-4">
            <label className="block text-gray-400 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-black text-white border border-gray-700 focus:outline-none focus:border-[#C5A46D]"
              placeholder="Create a password"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-400 mb-2">Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={formData.confirm}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-black text-white border border-gray-700 focus:outline-none focus:border-[#C5A46D]"
              placeholder="Confirm your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#C5A46D] text-black py-3 rounded-lg font-semibold hover:bg-[#E6C200] transition"
          >
            Sign Up
          </button>

          <div className="text-center mt-6 text-gray-400 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-[#C5A46D] hover:underline">
              Login
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
