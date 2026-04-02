// src/pages/AboutKQafrika.jsx
import React from "react";
import { FaBullseye, FaEye, FaGem, FaHandshake, FaHeart, FaLightbulb } from "react-icons/fa";
import directorImg from "../assets/lion.jpg";
import team1 from "../assets/lion.jpg";
import team2 from "../assets/lion.jpg";
import team3 from "../assets/lion.jpg";

export default function AboutKQafrika() {
  return (
    <main className="bg-black text-white min-h-screen px-6 md:px-20 py-16 space-y-24">

      {/* =================== WHO WE ARE =================== */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-[#C5A46D] mb-6">
          Who We Are
        </h1>

        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6">
          KQAFRIKA Tours is a premier global travel company dedicated to crafting 
          extraordinary journeys across every corner of the world. We believe travel 
          is more than movement—it is an experience of discovery, connection, and transformation.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed">
          From the serene beaches of the Indian Ocean to the vibrant cities of Europe, 
          the wild landscapes of Africa, and the icy frontiers of Antarctica, we design 
          seamless travel experiences that combine luxury, adventure, and cultural depth. 
          Every journey we create is thoughtfully curated to reflect your dreams, your pace, and your story.
        </p>
      </section>

      {/* =================== WHAT WE DO (CARDS) =================== */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] text-center mb-12">
          What We Create For You
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            {
              title: "Tailored Travel Experiences",
              desc: "Every journey is uniquely designed to match your desires, ensuring a personalized adventure."
            },
            {
              title: "Luxury & Comfort",
              desc: "We partner with the finest services to guarantee elegance and comfort throughout your journey."
            },
            {
              title: "Global Exploration",
              desc: "From Africa to Asia, Europe to the Americas, we take you across all continents."
            },
            {
              title: "Adventure & Culture",
              desc: "Experience authentic moments—from safaris and cruises to cultural discoveries."
            },
            {
              title: "End-to-End Planning",
              desc: "We handle every detail so you can travel stress-free."
            },
            {
              title: "Dedicated Support",
              desc: "We stay with you throughout your journey for a smooth experience."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#111] p-6 rounded-2xl shadow-xl text-center 
              transition duration-300 transform hover:scale-105 
              hover:shadow-[0_0_25px_rgba(197,164,109,0.6)]"
            >
              <h3 className="text-xl font-semibold text-[#C5A46D] mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =================== MISSION & VISION =================== */}
      <section className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

        {/* Mission */}
        <div className="bg-[#111] p-8 rounded-2xl shadow-xl text-center 
        hover:shadow-[0_0_25px_rgba(197,164,109,0.6)] transition">
          <div className="flex justify-center mb-4 text-[#C5A46D] text-3xl">
            <FaBullseye />
          </div>
          <h2 className="text-2xl font-bold text-[#C5A46D] mb-4">
            Our Mission
          </h2>
          <p className="text-gray-300 leading-relaxed">
            To craft personalized and luxurious travel experiences that inspire 
            exploration, foster cultural connection, and create unforgettable memories.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-[#111] p-8 rounded-2xl shadow-xl text-center 
        hover:shadow-[0_0_25px_rgba(197,164,109,0.6)] transition">
          <div className="flex justify-center mb-4 text-[#C5A46D] text-3xl">
            <FaEye />
          </div>
          <h2 className="text-2xl font-bold text-[#C5A46D] mb-4">
            Our Vision
          </h2>
          <p className="text-gray-300 leading-relaxed">
            To become a globally recognized leader in travel, known for innovation, 
            excellence, and transformative journeys.
          </p>
        </div>

      </section>

      {/* =================== CORE VALUES =================== */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold text-[#C5A46D] text-center mb-12">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {[
            {
              icon: <FaGem />,
              title: "Excellence",
              desc: "We deliver world-class travel experiences with precision and care."
            },
            {
              icon: <FaHandshake />,
              title: "Integrity",
              desc: "We operate with honesty, transparency, and trust."
            },
            {
              icon: <FaHeart />,
              title: "Passion",
              desc: "Our love for travel drives everything we create."
            },
            {
              icon: <FaLightbulb />,
              title: "Innovation",
              desc: "We design fresh, unique, and modern travel experiences."
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-[#111] p-6 rounded-2xl shadow-xl text-center 
              transition duration-300 transform hover:scale-105 
              hover:shadow-[0_0_25px_rgba(197,164,109,0.6)]"
            >
              <div className="text-[#C5A46D] text-3xl mb-4 flex justify-center">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-[#C5A46D] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* =================== DIRECTOR =================== */}
      <section className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
        <img
          src={directorImg}
          alt="Director"
          className="w-60 h-60 object-cover rounded-full border-4 border-[#C5A46D]"
        />

        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-[#C5A46D]">
            Message from Our Director
          </h2>

          <p className="text-gray-300 leading-relaxed">
            "At KQAFRIKA Tours, we are passionate about transforming travel into 
            meaningful experiences. We don’t just plan trips—we create moments that inspire and connect."
          </p>

          <p className="text-gray-300 leading-relaxed">
            Every journey is handled with care, precision, and a deep understanding 
            of what makes travel truly special. We invite you to explore the world with us."
          </p>

          <p className="text-gray-400 font-semibold">
            — Director, KQAFRIKA Tours
          </p>
        </div>
      </section>

      {/* =================== TEAM =================== */}
      <section>
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-10">
          Meet Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[team1, team2, team3].map((img, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center 
              transition duration-300 hover:scale-105"
            >
              <img
                src={img}
                alt="Team Member"
                className="w-48 h-48 object-cover rounded-full border-4 border-[#C5A46D] mb-4"
              />
              <h3 className="text-xl font-semibold text-[#C5A46D]">
                Team Member {idx + 1}
              </h3>
              <p className="text-gray-400">Travel Specialist</p>
            </div>
          ))}
        </div>
      </section>
       <section>
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-10">
          Meet Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[team1, team2, team3].map((img, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center 
              transition duration-300 hover:scale-105"
            >
              <img
                src={img}
                alt="Team Member"
                className="w-48 h-48 object-cover rounded-full border-4 border-[#C5A46D] mb-4"
              />
              <h3 className="text-xl font-semibold text-[#C5A46D]">
                Team Member {idx + 1}
              </h3>
              <p className="text-gray-400">Travel Specialist</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-10">
          Meet Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[team1, team2, team3].map((img, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center 
              transition duration-300 hover:scale-105"
            >
              <img
                src={img}
                alt="Team Member"
                className="w-48 h-48 object-cover rounded-full border-4 border-[#C5A46D] mb-4"
              />
              <h3 className="text-xl font-semibold text-[#C5A46D]">
                Team Member {idx + 1}
              </h3>
              <p className="text-gray-400">Travel Specialist</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}


