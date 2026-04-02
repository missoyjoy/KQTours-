// src/pages/Packages.jsx
import React from "react";
import { Link } from "react-router-dom";

// Images (use your own)
import personalImg from "../assets/personal.jpg";
import familyImg from "../assets/family.jpg";
import corporateImg from "../assets/corporate.jpg";
import stateImg from "../assets/state.jpg";
import heroImg from "../assets/packages.jpg";


export default function Packages() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* ================= HERO ================= */}
      <section className="relative h-[60vh] flex items-center justify-center text-center px-6">
        <img
          src={heroImg}
          alt="Packages"
          className="absolute w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-[#C5A46D] mb-6">
            Our Travel Packages
          </h1>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            Discover curated travel experiences tailored to your lifestyle. 
            Whether it’s personal escapes, family adventures, or executive travel, 
            we design journeys that leave lasting memories.
          </p>
        </div>
      </section>

      {/* ================= PACKAGES ================= */}
      <section className="px-6 md:px-20 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] text-center mb-16">
          Choose Your Experience
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {[
            {
              name: "Personal",
              desc: "Tailored solo and couple travel experiences designed around your desires.",
              img: personalImg,
              link: "/personal",
            },
            {
              name: "Family",
              desc: "Fun, safe, and memorable trips crafted for families of all sizes.",
              img: familyImg,
              link: "/family",
            },
            {
              name: "Corporate",
              desc: "Professional travel solutions for business, executives, and teams.",
              img: corporateImg,
              link: "/corporate",
            },
            {
              name: "State Visits",
              desc: "High-level, secure, and well-coordinated travel for official delegations.",
              img: stateImg,
              link: "/state-visits",
            },
          ].map((pkg, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-xl 
              transform hover:scale-105 transition duration-300 
              hover:shadow-[0_0_25px_rgba(197,164,109,0.7)]"
            >
              {/* Image */}
              <img
                src={pkg.img}
                alt={pkg.name}
                className="h-56 w-full object-cover"
              />

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-[#C5A46D] mb-3">
                  {pkg.name}
                </h3>

                <p className="text-gray-400 mb-6">
                  {pkg.desc}
                </p>

                <Link
                  to={pkg.link}
                  className="bg-[#C5A46D] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition"
                >
                  Explore Package
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-6 md:px-20 pb-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-[#C5A46D] mb-6">
          Ready to Plan Your Journey?
        </h2>

        <p className="text-gray-400 mb-8">
          Let us craft a personalized travel experience tailored exactly to your needs.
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
