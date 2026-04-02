// src/pages/Family.jsx
import React from "react";
import { Link } from "react-router-dom";

import heroImg from "../assets/family.jpg";
import beachImg from "../assets/beach.jpg";
import parkImg from "../assets/themepark.jpg";
import safariImg from "../assets/safari.jpg";
import resortImg from "../assets/resort.jpg";
import cruiseImg from "../assets/cruise.jpg";
import cityImg from "../assets/city1.jpg";

export default function Family() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-[70vh] flex items-center justify-center text-center px-6">
        <img src={heroImg} alt="Family Travel" className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-[#C5A46D] mb-6">
            Family Travel Experiences
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Create unforgettable memories with the people who matter most.
          </p>
        </div>
      </section>

      {/* WHY FAMILY */}
      <section className="px-6 md:px-20 py-20 text-center max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#C5A46D] mb-8">
          Why Travel as a Family?
        </h2>

        <p className="text-gray-300 text-lg mb-6">
          Family travel strengthens bonds, creates lifelong memories, and gives 
          everyone a chance to explore, learn, and grow together.
        </p>

        <p className="text-gray-400">
          From relaxing holidays to exciting adventures, every moment becomes 
          a shared story worth remembering.
        </p>
      </section>

      {/* EXPERIENCES */}
      <section className="px-6 md:px-20 py-16 bg-[#0a0a0a]">
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-16">
          Perfect Family Experiences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            {
              title: "Beach Holidays",
              desc: "Relax and play by the ocean with family-friendly resorts.",
              img: beachImg,
            },
            {
              title: "Theme Parks",
              desc: "Exciting adventures for kids and adults alike.",
              img: parkImg,
            },
            {
              title: "Safari Trips",
              desc: "Discover wildlife together in unforgettable ways.",
              img: safariImg,
            },
            {
              title: "Luxury Resorts",
              desc: "Enjoy comfort, entertainment, and activities for all ages.",
              img: resortImg,
            },
            {
              title: "Cruise Vacations",
              desc: "All-in-one travel with fun, dining, and relaxation onboard.",
              img: cruiseImg,
            },
            {
              title: "City Explorations",
              desc: "Explore culture, food, and attractions as a family.",
              img: cityImg,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-xl 
              transform hover:scale-105 transition duration-300 
              hover:shadow-[0_0_25px_rgba(197,164,109,0.7)]"
            >
              <img src={item.img} alt={item.title} className="h-56 w-full object-cover" />

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-[#C5A46D] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 mb-6">{item.desc}</p>

                <Link
                  to="/get-quotation"
                  className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#E6C200]"
                >
                  Get a Quotation
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-20 py-20 text-center">
        <h2 className="text-3xl font-bold text-[#C5A46D] mb-6">
          Plan Your Family Getaway
        </h2>
        <p className="text-gray-400 mb-8">
          Let us create the perfect trip for your family.
        </p>

        <Link
          to="/get-quotation"
          className="bg-[#C5A46D] text-black px-8 py-3 rounded-xl font-semibold hover:bg-[#E6C200]"
        >
          Get a Quotation
        </Link>
      </section>

    </main>
  );
}
