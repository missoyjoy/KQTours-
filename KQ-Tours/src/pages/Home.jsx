import React from "react";
import { Link } from "react-router-dom";
import { FaGem, FaUserTie, FaMapMarkedAlt } from "react-icons/fa";

import Airplane from "../assets/Aeroplane.jpg";
import Train from "../assets/Train.jpg";
import SafariVan from "../assets/Van.jpg";
import Bus from "../assets/Bus.jpg";

export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <img
          src="https://i.pinimg.com/originals/cb/e0/5e/cbe05ed3a9d02b94b7dccb1df98a7691.gif"
          alt="Rotating Globe"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25"></div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#C5A46D] mb-3 leading-tight">
            Travel the world in Elegance, Comfort and Style — Live Your Dream with KQAFRIKA Tours
          </h1>
          <p className="text-gray-200 text-base md:text-xl max-w-xl mx-auto">
            Your ultimate travel experience, curated with luxury and precision
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-2xl md:text-4xl font-bold text-[#C5A46D] mb-10 text-center">
          Why Choose KQAFRIKA Tours
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { icon: <FaGem className="text-[#C5A46D] text-4xl mb-4" />, title: "Luxury Experiences", desc: "We curate unforgettable journeys with comfort, elegance, and style." },
            { icon: <FaUserTie className="text-[#C5A46D] text-4xl mb-4" />, title: "Expert Guides", desc: "Our local guides ensure authentic and safe experiences." },
            { icon: <FaMapMarkedAlt className="text-[#C5A46D] text-4xl mb-4" />, title: "Personalized Trips", desc: "Each journey is tailored to your preferences, from solo trips to family holidays." },
          ].map((item, i) => (
            <div key={i} className="bg-[#111] p-6 rounded-lg shadow-lg flex flex-col items-center text-center hover:scale-105 transition">
              {item.icon}
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TAGLINE + CTA */}
      <section className="py-16 px-6 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-[#C5A46D] mb-6 px-4">
          "Travel Beyond Limits, Experience True Luxury"
        </h2>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Link to="/destinations" className="bg-[#C5A46D] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#E6C200] transition">
            Explore Destinations
          </Link>
          <Link to="/get-quotation" className="border border-[#C5A46D] px-6 py-3 rounded-lg font-semibold hover:bg-[#C5A46D] hover:text-black transition">
            Get a Quotation
          </Link>
        </div>
      </section>

      {/* COMFORT & LUXURY */}
      <section className="py-16 px-6 md:px-20 bg-[#111]">
        <h2 className="text-2xl md:text-4xl font-bold text-[#C5A46D] mb-12 text-center">
          All about Comfort and Luxury
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { src: Airplane, label: "Airplane" },
            { src: Train, label: "Luxury Train" },
            { src: SafariVan, label: "Safari Van" },
            { src: Bus, label: "Luxury Bus" },
          ].map((item, i) => (
            <div key={i} className="bg-[#222] rounded-lg shadow-lg overflow-hidden hover:scale-105 transition">
              <img src={item.src} alt={item.label} className="w-full h-36 md:h-48 object-cover" />
              <div className="p-3 md:p-4 text-center">
                <h3 className="text-sm md:text-lg font-bold text-[#C5A46D]">{item.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
