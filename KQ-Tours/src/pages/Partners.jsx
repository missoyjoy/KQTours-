// src/pages/Partners.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// ===== HOTELS =====
import hotel1 from "../assets/hotel1.jpg";
import hotel2 from "../assets/hotel2.jpg";
import hotel3 from "../assets/hotel3.jpg";
import hotel4 from "../assets/hotel4.jpg";
import hotel5 from "../assets/hotel5.jpg";
import hotel6 from "../assets/hotel6.jpg";
import hotel7 from "../assets/hotel7.jpg";
import hotel8 from "../assets/hotel8.jpg";
import hotel9 from "../assets/hotel9.jpg";
import hotel10 from "../assets/hotel10.jpg";

// ===== AIRLINES =====
import airline1 from "../assets/airline1.jpg";
import airline2 from "../assets/airline2.jpg";
import airline3 from "../assets/airline3.jpg";
import airline4 from "../assets/airline4.jpg";
import airline5 from "../assets/airline5.jpg";
import airline6 from "../assets/airline6.jpg";
import airline7 from "../assets/airline7.jpg";
import airline8 from "../assets/airline8.jpg";
import airline9 from "../assets/airline9.jpg";
import airline10 from "../assets/airline10.jpg";

// ===== SAFARI =====
import safari1 from "../assets/safari1.jpg";
import safari2 from "../assets/safari2.jpg";
import safari3 from "../assets/safari3.jpg";
import safari4 from "../assets/safari4.jpg";
import safari5 from "../assets/safari5.jpg";
import safari6 from "../assets/safari6.jpg";
import safari7 from "../assets/safari7.jpg";
import safari8 from "../assets/safari8.jpg";
import safari9 from "../assets/safari9.jpg";
import safari10 from "../assets/safari10.jpg";

// ===== CRUISE =====
import cruise1 from "../assets/cruise1.jpg";
import cruise2 from "../assets/cruise2.jpg";
import cruise3 from "../assets/cruise3.jpg";
import cruise4 from "../assets/cruise4.jpg";
import cruise5 from "../assets/cruise5.jpg";
import cruise6 from "../assets/cruise6.jpg";
import cruise7 from "../assets/cruise7.jpg";
import cruise8 from "../assets/cruise8.jpg";
import cruise9 from "../assets/cruise9.jpg";
import cruise10 from "../assets/cruise10.jpg";

export default function Partners() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const partners = [
    {
      category: "Luxury Hotels",
      description:
        "Experience world-class hospitality through iconic luxury hotels across the globe.",
      items: [
        { name: "Burj Al Arab", img: hotel1, location: "Dubai, UAE (Asia)" },
        { name: "The Ritz Paris", img: hotel2, location: "Paris, France (Europe)" },
        { name: "Four Seasons Safari Lodge", img: hotel3, location: "Serengeti, Tanzania (Africa)" },
        { name: "The Plaza Hotel", img: hotel4, location: "New York, USA (North America)" },
        { name: "Belmond Copacabana Palace", img: hotel5, location: "Rio de Janeiro, Brazil (South America)" },
        { name: "Marina Bay Sands", img: hotel6, location: "Singapore (Asia)" },
        { name: "Fairmont Banff Springs", img: hotel7, location: "Canada (North America)" },
        { name: "The Savoy", img: hotel8, location: "London, UK (Europe)" },
        { name: "Soneva Fushi", img: hotel9, location: "Maldives (Asia)" },
        { name: "Longitude 131°", img: hotel10, location: "Australia (Oceania)" },
      ],
    },

    {
      category: "Airlines",
      description:
        "Fly with world-renowned airlines connecting every continent with excellence.",
      items: [
        { name: "Qatar Airways", img: airline1, location: "Doha (Global)" },
        { name: "Qantas Airways", img: airline2, location: "Dubai (Global)" },
        { name: "Turkish Airlines", img: airline3, location: "Singapore (Asia)" },
        { name: "British Airways", img: airline4, location: "UK (Europe)" },
        { name: "Emirates Airways", img: airline5, location: "Dubai (Global)" },
        { name: "Singapore Airlines", img: airline6, location: "Asia (Global)" },
        { name: "Lufthansa", img: airline7, location: "Germany (Europe)" },
        { name: "Kenya Airways", img: airline8, location: "Kenya (Africa)" },
        { name: "Ethiopian Airlines", img: airline9, location: "Ethiopia (Africa)" },
        { name: "Srilankan Airlines", img: airline10, location: "Sri Lanka (Asia)" },
      ],
    },

    {
      category: "Safari Adventures",
      description:
        "Explore the wild in breathtaking safari destinations across Africa and beyond.",
      items: [
        { name: "Maasai Mara Safari", img: safari1, location: "Kenya (Africa)" },
        { name: "Serengeti Migration", img: safari2, location: "Tanzania (Africa)" },
        { name: "Kruger National Park", img: safari3, location: "South Africa (Africa)" },
        { name: "Okavango Delta", img: safari4, location: "Botswana (Africa)" },
        { name: "Namib Desert Safari", img: safari5, location: "Namibia (Africa)" },
        { name: "Amazon Jungle Trek", img: safari6, location: "Brazil (South America)" },
        { name: "Yellowstone Wildlife", img: safari7, location: "USA (North America)" },
        { name: "Ranthambore Safari", img: safari8, location: "India (Asia)" },
        { name: "Kakadu National Park", img: safari9, location: "Australia (Oceania)" },
        { name: "Galápagos Expedition", img: safari10, location: "Ecuador (South America)" },
      ],
    },

    {
      category: "Cruise Journeys",
      description:
        "Sail across the world’s oceans with luxurious and unforgettable cruise experiences.",
      items: [
        { name: "Royal Caribbean", img: cruise1, location: "Caribbean (North America)" },
        { name: "MSC Cruises", img: cruise2, location: "Mediterranean (Europe)" },
        { name: "Norwegian Cruise Line", img: cruise3, location: "Global Oceans" },
        { name: "Celebrity Cruises", img: cruise4, location: "Europe & America" },
        { name: "Princess Cruises", img: cruise5, location: "Alaska (North America)" },
        { name: "Hurtigruten", img: cruise6, location: "Norway (Europe)" },
        { name: "Silversea Cruises", img: cruise7, location: "Antarctica" },
        { name: "Costa Cruises", img: cruise8, location: "Italy (Europe)" },
        { name: "Ponant Cruises", img: cruise9, location: "Polar Regions" },
        { name: "P&O Cruises", img: cruise10, location: "Australia (Oceania)" },
      ],
    },
  ];

  const categories = ["All", "Luxury Hotels", "Airlines", "Safari Adventures", "Cruise Journeys"];

  const filteredPartners = partners
    .filter((cat) => (activeCategory === "All" ? true : cat.category === activeCategory))
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      ),
    }));

  return (
    <main className="bg-black text-white min-h-screen px-6 md:px-20 py-20">

      {/* HERO */}
      <section className="text-center mb-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#C5A46D] mb-6">
          Our Partners & Brands
        </h1>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          We collaborate with leading global brands to deliver luxury travel experiences across all continents.
        </p>
      </section>

      {/* SEARCH */}
      <div className="max-w-xl mx-auto mb-10">
        <input
          type="text"
          placeholder="Search partners..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-5 py-3 rounded-lg bg-[#111] border border-[#333] text-white 
          focus:outline-none focus:border-[#C5A46D]"
        />
      </div>

      {/* FILTER */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full border transition ${
              activeCategory === cat
                ? "bg-[#C5A46D] text-black border-[#C5A46D]"
                : "border-gray-600 text-gray-300 hover:border-[#C5A46D]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      {filteredPartners.map((category, idx) => (
        <section key={idx} className="mb-20">

          <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-3">
            {category.category}
          </h2>

          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
            {category.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {category.items.map((item, i) => (
              <div
                key={i}
                data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
                className="bg-[#111] rounded-2xl overflow-hidden shadow-xl 
                transform hover:scale-105 transition duration-300 
                hover:shadow-[0_0_25px_rgba(197,164,109,0.7)]"
              >
                <img src={item.img} alt={item.name} className="h-56 w-full object-cover" />

                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-[#C5A46D] mb-2">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 mb-3">📍 {item.location}</p>

                  <Link
                    to="/get-quotation"
                    state={{ service: item.name, location: item.location }}
                    className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold 
                    hover:bg-[#E6C200] transition"
                  >
                    Get a Quotation
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </section>
      ))}
    </main>
  );
}

