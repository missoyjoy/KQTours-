// src/pages/StateVisits.jsx
import React from "react";
import { Link } from "react-router-dom";

import heroImg from "../assets/flags.jpg";
import protocolImg from "../assets/protocol2.jpg";
import securityImg from "../assets/protocol.jpg";
import jetImg from "../assets/private.jpg";
import hotelImg from "../assets/hotel6.jpg";
import convoyImg from "../assets/convoy.jpg";
import meetingImg from "../assets/state.jpg";

export default function StateVisits() {
  return (
    <main className="bg-[#050505] text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-[65vh] flex items-center justify-center text-center px-6">
        <img src={heroImg} alt="State Visits" className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 max-w-4xl bg-black/40 backdrop-blur-sm px-8 py-6 rounded-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-[#C5A46D] mb-6 tracking-wide">
            State And Diplomatic Travel
          </h1>
          <p className="text-[#C5A46D] text-lg md:text-xl leading-relaxed">
            From presidential delegations to high-level diplomatic missions, we orchestrate every detail with the utmost confidentiality, security, and protocol — ensuring world-class travel experiences befitting heads of state.
          </p>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="px-6 md:px-20 py-20 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-[#C5A46D] mb-8">
          Excellence in Every Detail
        </h2>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
          We specialize in organizing high-level state and diplomatic travel, ensuring 
          seamless coordination, maximum security, and unmatched professionalism.
        </p>

        <p className="text-gray-400">
          Every movement is planned with precision and executed with discretion.
        </p>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-20 py-16 bg-[#0a0a0a]">
        <h2 className="text-3xl font-bold text-[#C5A46D] text-center mb-16">
          Specialized Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {[
            { title: "Protocol Management", img: protocolImg },
            { title: "Security Coordination", img: securityImg },
            { title: "Private Jet Arrangements", img: jetImg },
            { title: "Luxury Accommodation", img: hotelImg },
            { title: "Official Convoys", img: convoyImg },
            { title: "Diplomatic Meetings", img: meetingImg },
          ].map((item, idx) => (
            <div key={idx} className="bg-black border border-[#C5A46D]/30 rounded-2xl overflow-hidden hover:shadow-[0_0_25px_rgba(197,164,109,0.5)] transition">
              <img src={item.img} alt={item.title} className="h-56 w-full object-cover" />
              <div className="p-6 text-center">
                <h3 className="text-xl text-[#C5A46D] mb-4">{item.title}</h3>
                <Link to="/get-quotation" className="border border-[#C5A46D] px-5 py-2 rounded-lg hover:bg-[#C5A46D] hover:text-black transition">
                  Request Arrangement
                </Link>
              </div>
            </div>
          ))}

        </div>
      </section>

    </main>
  );
}

