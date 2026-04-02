import React from "react";
import { Link } from "react-router-dom";
import { FaUmbrellaBeach, FaTree, FaMountain, FaCity, FaWater, FaShip, FaPlane, FaMapMarkedAlt, FaRegHandshake } from "react-icons/fa";

// Local images
import heroImg from "../assets/About.jpg";
import beachImg from "../assets/maldives.jpg";
import safariImg from "../assets/safari.jpg";
import mountainImg from "../assets/mountain.jpg";
import cityImg from "../assets/city.jpg";
import waterImg from "../assets/water.png";
import cruiseImg from "../assets/cruise.jpg";

export default function AboutUs() {
  return (
    <main className="bg-black text-white">

      {/* =================== HERO SECTION =================== */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <img
          src={heroImg}
          alt="Travel Hero"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#C5A46D] mb-4">
            Welcome to KQAFRIKA Tours
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            At KQAFRIKA Tours we offer luxury travel experiences tailored to your dreams, across all seven continents. From serene beaches to majestic mountains, we create memories that last a lifetime.
            We craft unforgettable journeys that blend luxury, adventure, and cultural discovery. From pristine beaches to bustling cities, majestic mountains to serene waterways, we take you to every corner of the globe.
          </p>
        </div>
      </section>

      {/* =================== DESTINATION CARDS =================== */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] mb-12">
          Destinations That Inspire
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            { img: beachImg, title: "Beach Paradise", icon: <FaUmbrellaBeach />, location: "Maldives, Asia" },
            { img: safariImg, title: "Safari Adventures", icon: <FaTree />, location: "Serengeti, Africa" },
            { img: mountainImg, title: "Mountain Escapes", icon: <FaMountain />, location: "Alps, Europe" },
            { img: cityImg, title: "City Lights", icon: <FaCity />, location: "Newyork, North America" },
            { img: waterImg, title: "Waterways", icon: <FaWater />, location: "Venice, Europe" },
            { img: cruiseImg, title: "Cruise Journeys", icon: <FaShip />, location: "Caribbean, North America" },
          ].map((dest, idx) => (
            <div key={idx} className="bg-[#111] rounded-2xl shadow-2xl overflow-hidden flex flex-col hover:scale-105 transition-transform duration-300">
              <img src={dest.img} alt={dest.title} className="h-56 w-full object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#C5A46D] mb-2 flex items-center gap-3">
                  {dest.icon} {dest.title}
                </h3>
                <p className="text-gray-400 mb-4">{dest.location}</p>
                <Link
                  to="/get-quotation"
                  className="mt-auto bg-[#C5A46D] text-black px-6 py-2 rounded-lg hover:bg-[#E6C200] font-semibold transition"
                >
                  Get a Quotation
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* =================== EXQUISITE 6-STEP PROCESS =================== */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] mb-12">
          Our Seamless 6-Step Travel Experience
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {[
            { step: 1, title: "Consultation & Travel Planning", desc: "We understand your desires and provide expert guidance to craft the perfect journey." },
            { step: 2, title: "Customized Itinerary Creation", desc: "Every trip is unique, with activities, accommodations, and timings tailored just for you." },
            { step: 3, title: "Booking Flights, Hotels & Transport", desc: "We handle all logistics seamlessly, ensuring comfort and reliability throughout." },
            { step: 4, title: "Destination Activities & Experiences", desc: "From local adventures to luxury experiences, we curate memorable moments." },
            { step: 5, title: "Personalized Support During Travel", desc: "Our team is available 24/7 to assist, so you can focus on enjoying every moment." },
            { step: 6, title: "Post-Trip Feedback & Memories", desc: "We ensure your memories are cherished and welcome your feedback to enhance future journeys." },
          ].map((proc, idx) => (
            <div key={idx} className="flex flex-col items-center bg-[#111] p-6 rounded-2xl shadow-xl hover:shadow-2xl transition">
              <div className="bg-[#C5A46D] text-black w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl mb-4">
                {proc.step}
              </div>
              <h4 className="text-lg font-semibold text-[#C5A46D] mb-2">{proc.title}</h4>
              <p className="text-gray-300">{proc.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* =================== LEARN MORE CTA =================== */}
      <section className="py-20 px-6 md:px-20 text-center">
        <Link
          to="/aboutkqafrika"
          className="bg-[#C5A46D] text-black px-10 py-4 rounded-2xl font-bold text-xl hover:bg-[#E6C200] transition"
        >
          Learn More About KQAFRIKA
        </Link>
      </section>

    </main>
  );
}



