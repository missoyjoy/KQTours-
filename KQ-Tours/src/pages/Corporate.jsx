// src/pages/Corporate.jsx
import React from "react";
import { Link } from "react-router-dom";

import heroImg from "../assets/corporate.jpg";
import businessImg from "../assets/business.jpg";
import conferenceImg from "../assets/conference.jpg";
import teamImg from "../assets/support.jpg";
import luxuryImg from "../assets/hotel3.jpg";
import flightsImg from "../assets/plane.jpg";
import hotelImg from "../assets/hotel4.jpg";

export default function Corporate() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-[70vh] flex items-center justify-center text-center px-6">
        <img src={heroImg} alt="Corporate Travel" className="absolute w-full h-full object-cover object-[center_70%]" />
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-[#C5A46D] mb-6">
            Corporate Travel Solutions
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Seamless, efficient, and professional travel tailored for business excellence.
          </p>
        </div>
      </section>

      {/* WHY CORPORATE */}
      <section className="px-6 md:px-20 py-20 text-center max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#C5A46D] mb-8">
          Why Corporate Travel?
        </h2>

        <p className="text-gray-300 text-lg mb-6">
          Business travel requires precision, efficiency, and reliability. 
          We ensure every detail is handled so you can focus on your objectives.
        </p>

        <p className="text-gray-400">
          From executive travel to team coordination, we deliver excellence at every step.
        </p>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-20 py-16 bg-[#0a0a0a]">
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-16">
          Corporate Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            { title: "Business Trips", desc: "Efficient travel planning for executives.", img: businessImg },
            { title: "Conferences", desc: "Seamless coordination for global events.", img: conferenceImg },
            { title: "Team Retreats", desc: "Build stronger teams through travel.", img: teamImg },
            { title: "Luxury Executive Travel", desc: "Premium comfort for top-level executives.", img: luxuryImg },
            { title: "Flight Management", desc: "Best routes and schedules worldwide.", img: flightsImg },
            { title: "Hotel Booking", desc: "Top-tier accommodation globally.", img: hotelImg },
          ].map((item, idx) => (
            <div key={idx} className="bg-[#111] rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition">
              <img src={item.img} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-6 text-center">
                <h3 className="text-xl text-[#C5A46D] mb-3">{item.title}</h3>
                <p className="text-gray-400 mb-6">{item.desc}</p>
                <Link to="/get-quotation" className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg">
                  Get a Quotation
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>

    </main>
  );
}

