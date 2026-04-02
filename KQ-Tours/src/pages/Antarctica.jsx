// src/pages/Antarctica.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import antarcticaMap from "../assets/Antarctica.jpg"; // hero map image
import icebergImg from "../assets/iceberg.jpg"; // sample activity images
import penguinsImg from "../assets/penguins.jpg";
import cruiseImg from "../assets/cruise.jpg";
import kayakImg from "../assets/kayak.jpg";
import Scientificimg from "../assets/Scientific.jpg";
import helicopterimg from "../assets/helicopter.jpg";
import polarimg from "../assets/polar.jpg";



// Realistic Antarctic activities
const antarcticaActivities = [
  { title: "Penguin Watching", location: "South Shetland Islands", img: penguinsImg },
  { title: "Iceberg Sightseeing", location: "Antarctic Peninsula", img: icebergImg },
  { title: "Glacier Hiking", location: "Lemaire Channel", img: icebergImg },
  { title: "Kayaking Adventure", location: "Neko Harbor", img: kayakImg },
  { title: "Polar Cruise", location: "Weddell Sea", img: polarimg },
  { title: "Wildlife Photography", location: "Deception Island", img: penguinsImg },
  { title: "Snowshoeing", location: "King George Island", img: icebergImg },
  { title: "Ice Climbing", location: "Antarctic Mountains", img: icebergImg },
  { title: "Scenic Helicopter Tours", location: "Palmer Archipelago", img: helicopterimg },
  { title: "Scientific Station Visits", location: "McMurdo Station", img: Scientificimg },
  { title: "Seal Watching", location: "South Orkney Islands", img: penguinsImg },
  { title: "Kayak with Icebergs", location: "Paradise Bay", img: kayakImg },
];

export default function Antarctica() {
  React.useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <main className="bg-gradient-to-b from-[#001e3c] to-[#000000] text-white min-h-screen">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex flex-col md:flex-row items-center overflow-hidden gap-0">
        {/* Background overlay text side */}
        <div
          className="md:w-1/2 z-10 px-6 md:px-10 py-20 flex flex-col gap-6"
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">
            The Last Wilderness on Earth
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
            Explore <br />
            <span className="text-[#C5A46D]">Antarctica</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-md">
            Towering icebergs, penguin colonies, and polar cruises await. Antarctica is the ultimate adventure for the bold and the curious.
          </p>
          <div className="flex gap-4 mt-2">
            <Link
              to="/get-quotation"
              className="bg-[#C5A46D] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#E6C200] transition"
            >
              Get a Quotation
            </Link>
            <a
              href="#experiences"
              className="border border-[#C5A46D] text-[#C5A46D] px-6 py-3 rounded-xl font-semibold hover:bg-[#C5A46D] hover:text-black transition"
            >
              View Experiences
            </a>
          </div>
        </div>

        {/* Image sliding in from right */}
        <div
          className="md:w-1/2 w-full relative h-[576px]"
          data-aos="fade-left"
          data-aos-duration="1200"
        >
          <img
            src={antarcticaMap}
            alt="Antarctica"
            className="w-full h-full object-cover object-bottom md:rounded-l-[60px] shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001e3c] via-transparent to-transparent md:rounded-l-[60px] pointer-events-none" />
          {/* Floating badge */}
          <div className="absolute bottom-8 left-8 bg-black/60 backdrop-blur-sm border border-[#C5A46D] rounded-2xl px-5 py-3">
            <p className="text-[#C5A46D] font-bold text-lg">12 Unique Experiences</p>
            <p className="text-gray-300 text-sm">Across the Antarctic Peninsula</p>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="px-6 md:px-20 py-16">
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-12">
          Top Experiences in Antarctica
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {antarcticaActivities.map((activity, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition duration-300"
              data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <img
                src={activity.img}
                alt={activity.title}
                className="w-full h-60 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-[#C5A46D] mb-2">
                  {activity.title}
                </h3>
                <p className="text-gray-400 mb-4">{activity.location}</p>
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
    </main>
  );
}

