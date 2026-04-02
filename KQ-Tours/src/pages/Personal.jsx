// src/pages/Personal.jsx
import React from "react";
import { Link } from "react-router-dom";

// Images (use your own)
import heroImg from "../assets/personal.jpg";
import beachImg from "../assets/beach.jpg";
import cityImg from "../assets/city.jpg";
import mountainImg from "../assets/mountain.jpg";
import safariImg from "../assets/safari.jpg";
import cruiseImg from "../assets/cruise.jpg";
import wellnessImg from "../assets/wellness.jpg";

export default function Personal() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* ================= HERO ================= */}
      <section className="relative h-[70vh] flex items-center justify-center text-center px-6">
        <img
          src={heroImg}
          alt="Personal Travel"
          className="absolute w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-[#C5A46D] mb-6">
            Personal Travel Experiences
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Travel on your own terms. Discover the world, reconnect with yourself, 
            and experience freedom like never before.
          </p>
        </div>
      </section>

      {/* ================= WHY SOLO ================= */}
      <section className="px-6 md:px-20 py-20 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] mb-8">
          Why Choose a Personal Tour?
        </h2>

        <p className="text-gray-300 text-lg leading-relaxed mb-6">
          A personal journey is more than just travel — it’s a chance to reconnect 
          with yourself, explore your passions, and move at your own pace. Whether 
          you're seeking peace, adventure, or inspiration, solo travel gives you 
          complete freedom to design your experience exactly how you want it.
        </p>

        <p className="text-gray-400">
          No schedules to follow, no compromises — just you and the world.
        </p>
      </section>

      {/* ================= EXPERIENCES ================= */}
      <section className="px-6 md:px-20 py-16 bg-[#0a0a0a]">
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] text-center mb-16">
          Explore Your Perfect Escape
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            {
              title: "Beach Retreats",
              desc: "Relax in serene beaches with crystal clear waters and luxury resorts.",
              img: beachImg,
            },
            {
              title: "City Escapes",
              desc: "Discover vibrant cities filled with culture, food, and nightlife.",
              img: cityImg,
            },
            {
              title: "Mountain Adventures",
              desc: "Reconnect with nature through hiking and breathtaking landscapes.",
              img: mountainImg,
            },
            {
              title: "Safari Experiences",
              desc: "Explore wildlife and nature in exclusive safari destinations.",
              img: safariImg,
            },
            {
              title: "Luxury Cruises",
              desc: "Travel across oceans in comfort and elegance.",
              img: cruiseImg,
            },
            {
              title: "Wellness Retreats",
              desc: "Rejuvenate your body and mind with spa and wellness experiences.",
              img: wellnessImg,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-xl 
              transform hover:scale-105 transition duration-300 
              hover:shadow-[0_0_25px_rgba(197,164,109,0.7)]"
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-[#C5A46D] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 mb-6">
                  {item.desc}
                </p>

                <Link
                  to="/get-quotation"
                  className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition"
                >
                  Get a Quotation
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-6 md:px-20 py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-[#C5A46D] mb-6">
          Ready to Travel Your Way?
        </h2>

        <p className="text-gray-400 mb-8">
          Let us design a personalized journey tailored just for you.
        </p>

        <Link
          to="/get-quotation"
          className="bg-[#C5A46D] text-black px-8 py-3 rounded-xl font-semibold hover:bg-[#E6C200] transition"
        >
          Get a Quotation
        </Link>
      </section>

    </main>
  );
}

