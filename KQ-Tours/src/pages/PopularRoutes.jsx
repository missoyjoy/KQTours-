// src/pages/PopularRoutes.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import aeroplaneImg from "../assets/Aeroplane.jpg";
import safariImg from "../assets/safari1.jpg";
import safariImg2 from "../assets/safari2.jpg";
import cityImg from "../assets/city1.jpg";
import adventureImg from "../assets/adventure.jpg";
import adventureImg2 from "../assets/adventure2.jpg";
import beachImg from "../assets/beach.jpg";
import beachImg2 from "../assets/beach2.jpg";
import historyImg from "../assets/history1.jpg";
import historyImg2 from "../assets/history2.jpg";
import islandImg from "../assets/island1.jpg";
import mountainImg from "../assets/mountain.jpg";
import mountainImg2 from "../assets/mountain2.jpg";
import cultureImg from "../assets/culture.jpg";
import desertImg from "../assets/desert1.jpg";
import cruiseImg from "../assets/cruise1.jpg";
import rainforestImg from "../assets/rainforest1.jpg";
import volcanoImg from "../assets/volcano1.jpg";
import skiingImg from "../assets/skiing.jpg";
import hikingImg from "../assets/hiking.jpg";
import maldivesImg from "../assets/maldives.jpg";
import wineImg from "../assets/wine.jpg";

const allRoutes = [
  { route: "Nairobi - Maasai Mara", continent: "Africa", duration: "5 Days", price: "$1,200", tag: "Safari", img: safariImg },
  { route: "London - Paris - Rome", continent: "Europe", duration: "10 Days", price: "$2,800", tag: "City Escape", img: cityImg },
  { route: "New York - Los Angeles", continent: "North America", duration: "7 Days", price: "$1,800", tag: "Road Trip", img: adventureImg },
  { route: "Dubai - Maldives", continent: "Asia", duration: "6 Days", price: "$3,500", tag: "Luxury", img: maldivesImg },
  { route: "Cairo - Luxor - Aswan", continent: "Africa", duration: "8 Days", price: "$1,600", tag: "Historical", img: historyImg },
  { route: "Sydney - Great Barrier Reef", continent: "Australia", duration: "5 Days", price: "$2,200", tag: "Adventure", img: islandImg },
  { route: "Rio de Janeiro - Machu Picchu", continent: "South America", duration: "12 Days", price: "$3,100", tag: "Explorer", img: mountainImg },
  { route: "Bangkok - Bali - Singapore", continent: "Asia", duration: "10 Days", price: "$2,400", tag: "Island Hop", img: beachImg },
  { route: "Cape Town - Victoria Falls", continent: "Africa", duration: "9 Days", price: "$2,700", tag: "Wildlife", img: safariImg2 },
  { route: "Tokyo - Kyoto - Osaka", continent: "Asia", duration: "8 Days", price: "$2,900", tag: "Cultural", img: cultureImg },
  { route: "Cancun - Cuba - Jamaica", continent: "North America", duration: "10 Days", price: "$2,600", tag: "Caribbean", img: beachImg2 },
  { route: "Patagonia - Antarctica", continent: "Antarctica", duration: "14 Days", price: "$8,500", tag: "Expedition", img: mountainImg2 },
  { route: "Marrakech - Sahara Desert", continent: "Africa", duration: "6 Days", price: "$1,400", tag: "Desert", img: desertImg },
  { route: "Barcelona - Ibiza - Santorini", continent: "Europe", duration: "10 Days", price: "$3,200", tag: "Beach & Party", img: beachImg },
  { route: "Queenstown - Milford Sound", continent: "Australia", duration: "7 Days", price: "$2,500", tag: "Adventure", img: adventureImg2 },
  { route: "Amazon - Galapagos", continent: "South America", duration: "12 Days", price: "$4,200", tag: "Wildlife", img: rainforestImg },
  { route: "Bali - Komodo - Raja Ampat", continent: "Asia", duration: "14 Days", price: "$3,800", tag: "Island Hop", img: islandImg },
  { route: "Kilimanjaro - Zanzibar", continent: "Africa", duration: "10 Days", price: "$2,300", tag: "Trek & Beach", img: mountainImg },
  { route: "Whistler - Banff - Vancouver", continent: "North America", duration: "9 Days", price: "$2,900", tag: "Ski & Nature", img: skiingImg },
  { route: "Bordeaux - Tuscany - Douro", continent: "Europe", duration: "10 Days", price: "$3,400", tag: "Wine Tour", img: wineImg },
  { route: "Nile Cruise - Red Sea", continent: "Africa", duration: "10 Days", price: "$2,100", tag: "Cruise", img: cruiseImg },
  { route: "Nepal Everest Base Camp", continent: "Asia", duration: "14 Days", price: "$3,600", tag: "Trekking", img: hikingImg },
  { route: "Iceland Ring Road", continent: "Europe", duration: "10 Days", price: "$3,000", tag: "Road Trip", img: volcanoImg },
  { route: "Buenos Aires - Iguazu - Lima", continent: "South America", duration: "12 Days", price: "$3,300", tag: "Explorer", img: historyImg2 },
];

const continents = ["All", "Africa", "Europe", "Asia", "North America", "South America", "Australia", "Antarctica"];

export default function PopularRoutes() {
  const [activeFilter, setActiveFilter] = useState("All");

  React.useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const filtered = activeFilter === "All" ? allRoutes : allRoutes.filter(r => r.continent === activeFilter);

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-[50vh] flex items-center justify-center text-center px-6 overflow-hidden">
        <img src={aeroplaneImg} alt="Popular Routes" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10" data-aos="fade-up">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">Handpicked For You</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-3 mb-4">
            Popular <span className="text-[#C5A46D]">Routes</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Explore our most loved travel routes across the globe. Starting prices per person — final quotes depend on travel dates, group size, and preferences.
          </p>
        </div>
      </section>

      {/* FILTERS */}
      <section className="px-6 md:px-20 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {continents.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                activeFilter === c
                  ? "bg-[#C5A46D] text-black"
                  : "border border-[#C5A46D] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-black"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* ROUTES GRID */}
      <section className="px-6 md:px-20 py-10">
        <p className="text-gray-500 text-sm mb-8 text-center">{filtered.length} routes found</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((route, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition duration-300 group"
              data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={route.img} alt={route.route} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute top-4 left-4 bg-[#C5A46D] text-black text-xs font-bold px-3 py-1 rounded-full">{route.tag}</span>
                <span className="absolute top-4 right-4 bg-black/60 text-gray-300 text-xs px-3 py-1 rounded-full">{route.continent}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-1">✈️ {route.route}</h3>
                <p className="text-gray-500 text-sm mb-4">⏱ {route.duration}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Starting from</p>
                    <p className="text-2xl font-extrabold text-[#C5A46D]">{route.price}</p>
                    <p className="text-xs text-gray-600">per person</p>
                  </div>
                  <Link to="/get-quotation" className="bg-[#C5A46D] text-black px-4 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition text-sm">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
