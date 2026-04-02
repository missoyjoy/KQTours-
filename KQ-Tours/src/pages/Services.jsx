// src/pages/Services.jsx
import React from "react";
import { Link } from "react-router-dom";

// Images
import planning from "../assets/city.jpg";
import flights from "../assets/plane.jpg";
import hotel from "../assets/Beach2.jpeg";
import support from "../assets/support.jpg";
import beach from "../assets/maldives.jpg";
import safari from "../assets/safari.jpg";
import cruise from "../assets/cruise.jpg";
import mountain from "../assets/mountain.jpg";
import city from "../assets/city.jpg";
import honeymoon from "../assets/cruise.jpg";

export default function Services() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* =================== HERO =================== */}
      <section className="py-20 px-6 md:px-20 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#C5A46D] mb-6">
          Our Services
        </h1>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          We provide end-to-end travel solutions and curated experiences across the globe. 
          Every journey is seamless, luxurious, and unforgettable.
        </p>
      </section>

      {/* =================== CORE SERVICES =================== */}
      <section className="px-6 md:px-20 py-16" data-aos="fade-right">
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-12">
          Core Travel Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              img: planning,
              title: "Travel Consultation",
              desc: "We design a journey tailored specifically to your needs.",
              location: "Available Worldwide"
            },
            {
              img: flights,
              title: "Flight Booking",
              desc: "Comfortable and efficient flights with global airlines.",
              location: "Global Airlines"
            },
            {
              img: hotel,
              title: "Hotel & Accommodation",
              desc: "Luxury hotels, resorts, and unique stays carefully selected.",
              location: "Worldwide Destinations"
            },
            {
              img: planning,
              title: "Itinerary Planning",
              desc: "Day-by-day plans ensuring a smooth and enriching experience.",
              location: "Customized Globally"
            },
            {
              img: support,
              title: "Travel Support",
              desc: "24/7 assistance throughout your journey for peace of mind.",
              location: "Anywhere You Travel"
            },
            {
              img: flights,
              title: "Transport & Logistics",
              desc: "Seamless local transfers, pickups, and logistics.",
              location: "All Destinations"
            }
          ].map((service, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-xl 
                transform hover:scale-105 transition duration-300 
                hover:shadow-[0_0_25px_rgba(197,164,109,0.7)]"
            >
              <img src={service.img} alt={service.title} className="h-56 w-full object-cover" />

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-[#C5A46D] mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-2">{service.desc}</p>
                <p className="text-gray-500 text-sm mb-4">📍 {service.location}</p>

                <Link
                  to="/get-quotation"
                  state={{ service: service.title }}
                  className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition"
                >
                  Get a Quotation
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================== SIGNATURE EXPERIENCES =================== */}
      <section className="px-6 md:px-20 py-16 bg-[#0a0a0a]" data-aos="fade-left">
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-12">
          Signature Travel Experiences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              img: beach,
              title: "Beach Luxury",
              desc: "Relax in world-class beachfront resorts and tropical escapes.",
              location: "Maldives, Zanzibar, Seychelles"
            },
            {
              img: safari,
              title: "Safari Adventures",
              desc: "Experience wildlife and nature in its most raw and beautiful form.",
              location: "Maasai Mara, Serengeti, Kruger"
            },
            {
              img: city,
              title: "City Escapes",
              desc: "Explore iconic cities filled with culture, luxury, and energy.",
              location: "Paris, Dubai, New York"
            },
            {
              img: cruise,
              title: "Cruise Journeys",
              desc: "Sail across oceans with curated luxury cruise experiences.",
              location: "Caribbean, Mediterranean"
            },
            {
              img: mountain,
              title: "Mountain Retreats",
              desc: "Escape into serene mountain landscapes and scenic views.",
              location: "Swiss Alps, Kilimanjaro"
            },
            {
              img: honeymoon,
              title: "Romantic Getaways",
              desc: "Create unforgettable romantic memories in breathtaking destinations.",
              location: "Bali, Santorini, Maldives"
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-xl 
                transform hover:scale-105 transition duration-300 
                hover:shadow-[0_0_25px_rgba(197,164,109,0.7)]"
            >
              <img src={item.img} alt={item.title} className="h-56 w-full object-cover" />

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-[#C5A46D] mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 mb-2">{item.desc}</p>
                <p className="text-gray-500 text-sm mb-4">📍 {item.location}</p>

                <Link
                  to="/get-quotation"
                  state={{ service: item.title }}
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





