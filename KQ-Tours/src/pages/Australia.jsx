// src/pages/Australia.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImg from "../assets/Australia.jpg";
import beachImg from "../assets/beach.jpg";
import beachImg2 from "../assets/beach2.jpg";
import mountainImg from "../assets/mountain.jpg";
import mountainImg2 from "../assets/mountain2.jpg";
import cityImg from "../assets/city1.jpg";
import cityImg2 from "../assets/city.jpg";
import cruiseImg from "../assets/cruise1.jpg";
import cruiseImg2 from "../assets/cruise2.jpg";
import cultureImg from "../assets/culture.jpg";
import cultureImg2 from "../assets/culture2.jpg";
import historyImg from "../assets/history1.jpg";
import historyImg2 from "../assets/history2.jpg";
import adventureImg from "../assets/adventure.jpg";
import adventureImg2 from "../assets/adventure2.jpg";
import hikingImg from "../assets/hiking.jpg";
import desertImg1 from "../assets/desert1.jpg";
import desertImg2 from "../assets/desert2.jpg";
import islandImg1 from "../assets/island1.jpg";
import islandImg2 from "../assets/island2.jpg";
import rainforestImg from "../assets/rainforest1.jpg";
import rainforestImg2 from "../assets/rainforest2.jpg";
import safariImg from "../assets/safari1.jpg";
import safariImg2 from "../assets/safari2.jpg";
import volcanoImg from "../assets/volcano1.jpg";
import wineImg from "../assets/wine.jpg";
import wellnessImg from "../assets/wellness.jpg";
import skiingImg from "../assets/skiing.jpg";

const countriesData = [
  { name: "Australia", img: desertImg1 },
  { name: "New Zealand", img: mountainImg },
  { name: "Fiji", img: islandImg1 },
  { name: "Papua New Guinea", img: rainforestImg },
  { name: "Samoa", img: beachImg },
  { name: "Tonga", img: islandImg2 },
  { name: "Vanuatu", img: volcanoImg },
  { name: "Solomon Islands", img: beachImg2 },
  { name: "New Caledonia", img: islandImg1 },
  { name: "Cook Islands", img: beachImg },
  { name: "Tahiti", img: islandImg2 },
  { name: "Palau", img: adventureImg },
  { name: "Micronesia", img: cruiseImg },
  { name: "Kiribati", img: beachImg2 },
  { name: "Norfolk Island", img: historyImg },
];

const experiencesData = {
  Australia: [
    { title: "Great Barrier Reef", location: "Queensland, Australia", desc: "Dive and snorkel the world's largest coral reef system with incredible marine life.", img: beachImg },
    { title: "Sydney City Tour", location: "Sydney, Australia", desc: "Explore the Opera House, Harbour Bridge, and stunning Bondi Beach.", img: cityImg },
    { title: "Uluru Sacred Rock", location: "Northern Territory, Australia", desc: "Witness the sacred Aboriginal monolith glow red at sunrise and sunset.", img: desertImg1 },
    { title: "Great Ocean Road", location: "Victoria, Australia", desc: "Drive one of the world's most scenic coastal roads past the Twelve Apostles.", img: adventureImg },
    { title: "Daintree Rainforest", location: "Queensland, Australia", desc: "Explore the world's oldest tropical rainforest teeming with unique wildlife.", img: rainforestImg },
    { title: "Whitsunday Islands", location: "Queensland, Australia", desc: "Sail between stunning islands with pristine white-sand beaches and coral reefs.", img: islandImg1 },
  ],
  "New Zealand": [
    { title: "Milford Sound Cruise", location: "Fiordland, New Zealand", desc: "Cruise through one of the world's most stunning fjords with towering waterfalls.", img: cruiseImg },
    { title: "Hobbiton Tour", location: "Matamata, New Zealand", desc: "Visit the real-life Shire from Lord of the Rings in the rolling green hills.", img: cultureImg },
    { title: "Queenstown Adventure", location: "Queenstown, New Zealand", desc: "Bungee jump, skydive, and jet boat in the adventure capital of the world.", img: adventureImg },
    { title: "Tongariro Alpine Crossing", location: "Tongariro NP, New Zealand", desc: "Hike one of the world's best day walks past active volcanoes and emerald lakes.", img: hikingImg },
    { title: "Bay of Islands", location: "Northland, New Zealand", desc: "Sail, dolphin watch, and explore 144 stunning islands in this beautiful bay.", img: islandImg2 },
    { title: "Rotorua Geothermal", location: "Rotorua, New Zealand", desc: "Witness geysers, mud pools, and experience Maori culture in this geothermal wonderland.", img: volcanoImg },
  ],
  Fiji: [
    { title: "Island Hopping", location: "Mamanuca Islands, Fiji", desc: "Hop between stunning tropical islands with crystal-clear lagoons and coral reefs.", img: islandImg1 },
    { title: "Coral Coast Diving", location: "Viti Levu, Fiji", desc: "Dive the world-class soft coral reefs of the Coral Coast.", img: beachImg },
    { title: "Yasawa Islands", location: "Yasawa, Fiji", desc: "Explore remote volcanic islands with pristine beaches and traditional villages.", img: islandImg2 },
    { title: "Fijian Village Tour", location: "Navala, Fiji", desc: "Visit a traditional Fijian village and experience authentic island culture.", img: cultureImg },
    { title: "Luxury Resort Stay", location: "Laucala Island, Fiji", desc: "Indulge in one of the world's most exclusive private island resorts.", img: wellnessImg },
    { title: "Kayaking & Snorkeling", location: "Taveuni, Fiji", desc: "Kayak through mangroves and snorkel the stunning Rainbow Reef.", img: adventureImg2 },
  ],
  "Papua New Guinea": [
    { title: "Kokoda Track Trek", location: "Owen Stanley Range, PNG", desc: "Hike the legendary WWII trail through dense jungle and mountain terrain.", img: hikingImg },
    { title: "Sepik River Cruise", location: "Sepik, Papua New Guinea", desc: "Cruise the mighty Sepik River and visit remote tribal villages.", img: cruiseImg2 },
    { title: "Tribal Culture Tour", location: "Mount Hagen, PNG", desc: "Witness the spectacular Sing-Sing festival with hundreds of tribal groups.", img: cultureImg2 },
    { title: "Diving Milne Bay", location: "Milne Bay, PNG", desc: "Dive some of the world's most pristine and biodiverse coral reefs.", img: adventureImg },
    { title: "Rabaul Volcano", location: "East New Britain, PNG", desc: "Explore the dramatic volcanic landscape surrounding Rabaul harbour.", img: volcanoImg },
    { title: "Bird of Paradise Tour", location: "Tari Valley, PNG", desc: "Spot the spectacular birds of paradise in their natural highland habitat.", img: safariImg },
  ],
  Samoa: [
    { title: "To Sua Ocean Trench", location: "Lotofaga, Samoa", desc: "Swim in a stunning natural swimming hole connected to the ocean by a lava tunnel.", img: beachImg2 },
    { title: "Lalomanu Beach", location: "Aleipata, Samoa", desc: "Relax on one of the South Pacific's most beautiful white-sand beaches.", img: beachImg },
    { title: "Samoan Cultural Village", location: "Apia, Samoa", desc: "Experience traditional Samoan fiafia nights with dance, food, and fire shows.", img: cultureImg },
    { title: "Papapapaitai Falls", location: "Upolu, Samoa", desc: "Visit one of the South Pacific's most spectacular waterfalls.", img: adventureImg2 },
    { title: "Savai'i Island", location: "Savai'i, Samoa", desc: "Explore the largest Polynesian island with lava fields and pristine beaches.", img: islandImg1 },
    { title: "Snorkeling & Diving", location: "Palolo Deep, Samoa", desc: "Snorkel in a stunning marine reserve with vibrant coral and tropical fish.", img: islandImg2 },
  ],
  Tonga: [
    { title: "Whale Swimming", location: "Vava'u, Tonga", desc: "Swim with humpback whales in one of the world's only places where it's permitted.", img: cruiseImg },
    { title: "Ha'apai Islands", location: "Ha'apai, Tonga", desc: "Explore pristine uninhabited islands with stunning beaches and coral reefs.", img: islandImg2 },
    { title: "Tongan Cultural Tour", location: "Nuku'alofa, Tonga", desc: "Experience traditional Tongan culture, dance, and the royal palace.", img: cultureImg2 },
    { title: "Kayaking & Snorkeling", location: "Vava'u, Tonga", desc: "Kayak between stunning islands and snorkel vibrant coral gardens.", img: adventureImg },
    { title: "Eua Island Hiking", location: "Eua, Tonga", desc: "Hike through Tonga's oldest island with dramatic cliffs and ancient forests.", img: hikingImg },
    { title: "Beach Relaxation", location: "Pangaimotu, Tonga", desc: "Relax on a stunning island just minutes from the Tongan capital.", img: beachImg },
  ],
  Vanuatu: [
    { title: "Mount Yasur Volcano", location: "Tanna, Vanuatu", desc: "Stand on the rim of one of the world's most accessible active volcanoes.", img: volcanoImg },
    { title: "Champagne Beach", location: "Espiritu Santo, Vanuatu", desc: "Relax on one of the South Pacific's most stunning white-sand beaches.", img: beachImg2 },
    { title: "Blue Holes Diving", location: "Espiritu Santo, Vanuatu", desc: "Dive the stunning blue holes and the famous SS President Coolidge wreck.", img: adventureImg2 },
    { title: "Land Diving Ceremony", location: "Pentecost, Vanuatu", desc: "Witness the original bungee jump — men diving from wooden towers with vines.", img: cultureImg },
    { title: "Mele Cascades", location: "Port Vila, Vanuatu", desc: "Swim and slide through a stunning series of natural waterfalls.", img: adventureImg },
    { title: "Cultural Village Tour", location: "Tanna, Vanuatu", desc: "Visit traditional kastom villages and experience authentic Melanesian culture.", img: cultureImg2 },
  ],
  "Solomon Islands": [
    { title: "WWII Diving", location: "Iron Bottom Sound, Solomon Islands", desc: "Dive on dozens of WWII shipwrecks and aircraft in crystal-clear waters.", img: historyImg },
    { title: "Marovo Lagoon", location: "Western Province, Solomon Islands", desc: "Explore the world's largest saltwater lagoon with stunning coral reefs.", img: islandImg1 },
    { title: "Skull Island", location: "New Georgia, Solomon Islands", desc: "Visit the eerie skull shrines of ancient headhunting warriors.", img: historyImg2 },
    { title: "Rainforest Trekking", location: "Guadalcanal, Solomon Islands", desc: "Trek through pristine jungle to hidden waterfalls and remote villages.", img: rainforestImg2 },
    { title: "Traditional Canoe Tour", location: "Malaita, Solomon Islands", desc: "Paddle traditional dugout canoes and visit artificial island villages.", img: cultureImg },
    { title: "Beach Relaxation", location: "Gizo, Solomon Islands", desc: "Relax on stunning beaches and snorkel pristine reefs in the Western Province.", img: beachImg },
  ],
  "New Caledonia": [
    { title: "Lagoon Cruise", location: "Grande Terre, New Caledonia", desc: "Cruise the world's largest lagoon — a UNESCO World Heritage Site.", img: cruiseImg2 },
    { title: "Isle of Pines", location: "Île des Pins, New Caledonia", desc: "Visit the jewel of the Pacific with its stunning natural pools and beaches.", img: islandImg2 },
    { title: "Noumea City Tour", location: "Noumea, New Caledonia", desc: "Explore the most cosmopolitan city in the South Pacific with French flair.", img: cityImg2 },
    { title: "Kanak Cultural Tour", location: "Northern Province, New Caledonia", desc: "Discover the rich culture and traditions of the indigenous Kanak people.", img: cultureImg2 },
    { title: "Snorkeling & Diving", location: "Amédée Island, New Caledonia", desc: "Snorkel and dive the stunning coral reefs of the New Caledonian lagoon.", img: beachImg2 },
    { title: "Heart of Voh", location: "Voh, New Caledonia", desc: "See the famous heart-shaped mangrove visible from the air.", img: adventureImg },
  ],
  "Cook Islands": [
    { title: "Aitutaki Lagoon", location: "Aitutaki, Cook Islands", desc: "Cruise the world's most beautiful lagoon with its stunning turquoise waters.", img: islandImg1 },
    { title: "Rarotonga Hiking", location: "Rarotonga, Cook Islands", desc: "Hike the Cross-Island Track through lush jungle to stunning mountain views.", img: hikingImg },
    { title: "Black Pearl Farm", location: "Manihiki, Cook Islands", desc: "Visit a black pearl farm and learn about the Cook Islands' prized gem.", img: cultureImg },
    { title: "Snorkeling Muri Lagoon", location: "Muri, Cook Islands", desc: "Snorkel the stunning Muri Lagoon with its crystal-clear waters and coral.", img: beachImg },
    { title: "Cultural Night Show", location: "Rarotonga, Cook Islands", desc: "Experience traditional Cook Islands dance, music, and island feast.", img: cultureImg2 },
    { title: "Island Hopping", location: "Cook Islands", desc: "Explore the 15 stunning islands scattered across 2 million sq km of ocean.", img: islandImg2 },
  ],
  Tahiti: [
    { title: "Bora Bora Overwater Bungalow", location: "Bora Bora, French Polynesia", desc: "Stay in a luxury overwater bungalow above the stunning turquoise lagoon.", img: islandImg1 },
    { title: "Moorea Island Tour", location: "Moorea, French Polynesia", desc: "Explore the stunning heart-shaped island with dramatic peaks and lagoons.", img: mountainImg2 },
    { title: "Shark & Ray Feeding", location: "Bora Bora, French Polynesia", desc: "Snorkel with blacktip reef sharks and stingrays in the crystal lagoon.", img: adventureImg2 },
    { title: "Tahiti Cultural Tour", location: "Papeete, French Polynesia", desc: "Discover Polynesian culture, dance, and the vibrant Papeete market.", img: cultureImg },
    { title: "Rangiroa Diving", location: "Rangiroa, French Polynesia", desc: "Dive one of the world's largest atolls with dolphins, sharks, and manta rays.", img: adventureImg },
    { title: "Huahine Island", location: "Huahine, French Polynesia", desc: "Explore the Garden of Eden — Tahiti's most unspoiled and authentic island.", img: beachImg2 },
  ],
  Palau: [
    { title: "Jellyfish Lake", location: "Eil Malk, Palau", desc: "Swim with millions of harmless golden jellyfish in a stunning marine lake.", img: adventureImg },
    { title: "Blue Corner Diving", location: "Ngemelis, Palau", desc: "Dive one of the world's top dive sites with sharks, rays, and huge schools of fish.", img: islandImg2 },
    { title: "Rock Islands Tour", location: "Rock Islands, Palau", desc: "Kayak through the stunning mushroom-shaped limestone islands of Palau.", img: adventureImg2 },
    { title: "WWII Wrecks Diving", location: "Palau", desc: "Dive on Japanese WWII shipwrecks and aircraft in crystal-clear waters.", img: historyImg2 },
    { title: "Ngardmau Waterfall", location: "Ngardmau, Palau", desc: "Hike through jungle to Palau's largest waterfall.", img: hikingImg },
    { title: "Traditional Village Tour", location: "Babeldaob, Palau", desc: "Visit traditional Palauan villages and learn about ancient bai meeting houses.", img: cultureImg2 },
  ],
  Micronesia: [
    { title: "Truk Lagoon Diving", location: "Chuuk, Micronesia", desc: "Dive the world's greatest wreck diving destination with 60+ WWII ships.", img: historyImg },
    { title: "Pohnpei Nan Madol", location: "Pohnpei, Micronesia", desc: "Explore the ancient Venice of the Pacific — a city built on artificial islands.", img: historyImg2 },
    { title: "Yap Traditional Culture", location: "Yap, Micronesia", desc: "Experience one of the Pacific's most traditional cultures with stone money.", img: cultureImg },
    { title: "Manta Ray Diving", location: "Yap, Micronesia", desc: "Dive with giant manta rays in one of the world's best manta ray dive sites.", img: adventureImg },
    { title: "Kosrae Rainforest", location: "Kosrae, Micronesia", desc: "Explore the lush rainforest and pristine coral reefs of the Sleeping Lady island.", img: rainforestImg },
    { title: "Island Hopping", location: "Caroline Islands, Micronesia", desc: "Explore the remote and stunning islands of the Caroline archipelago.", img: islandImg1 },
  ],
  Kiribati: [
    { title: "Christmas Island", location: "Kiritimati, Kiribati", desc: "Visit the world's largest coral atoll and experience world-class fly fishing.", img: islandImg2 },
    { title: "Tarawa Atoll", location: "South Tarawa, Kiribati", desc: "Explore the WWII battlefield and experience authentic I-Kiribati culture.", img: historyImg },
    { title: "Snorkeling & Diving", location: "Abaiang, Kiribati", desc: "Dive pristine coral reefs in one of the Pacific's most remote destinations.", img: beachImg },
    { title: "Traditional Dance", location: "Tarawa, Kiribati", desc: "Watch the spectacular te bino traditional dance performed by local communities.", img: cultureImg2 },
    { title: "Fishing Adventure", location: "Phoenix Islands, Kiribati", desc: "Fish in the world's largest marine protected area with incredible biodiversity.", img: adventureImg2 },
    { title: "Sunset Beach", location: "Betio, Kiribati", desc: "Watch stunning sunsets over the Pacific from Kiribati's beautiful beaches.", img: beachImg2 },
  ],
  "Norfolk Island": [
    { title: "Convict History Tour", location: "Kingston, Norfolk Island", desc: "Explore the UNESCO World Heritage convict settlement and colonial ruins.", img: historyImg },
    { title: "Bounty Mutiny History", location: "Norfolk Island", desc: "Discover the fascinating story of the Pitcairn Islanders descended from the Bounty mutineers.", img: historyImg2 },
    { title: "Norfolk Pine Forest", location: "Mount Pitt, Norfolk Island", desc: "Hike through the iconic Norfolk Pine forests to stunning ocean viewpoints.", img: hikingImg },
    { title: "Snorkeling Emily Bay", location: "Emily Bay, Norfolk Island", desc: "Snorkel in the stunning protected lagoon with crystal-clear waters.", img: beachImg },
    { title: "Whale Watching", location: "Norfolk Island", desc: "Watch humpback whales migrate past the island between June and October.", img: cruiseImg },
    { title: "Local Culture & Food", location: "Burnt Pine, Norfolk Island", desc: "Experience the unique Norf'k culture and taste local island cuisine.", img: cultureImg },
  ],
};

export default function Australia() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const experiencesRef = useRef(null);

  React.useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleCountryClick = (name) => {
    setSelectedCountry(name);
    setTimeout(() => {
      experiencesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <img src={heroImg} alt="Australia & Oceania" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl" data-aos="fade-right">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">The Land Down Under & Beyond</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-3 mb-5">
            Explore <span className="text-[#C5A46D]">Australia & Oceania</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            From the Great Barrier Reef to New Zealand's fjords, Fiji's lagoons to Papua New Guinea's tribal cultures — Oceania is a world of extraordinary natural beauty and adventure.
          </p>
          <div className="flex gap-4">
            <Link to="/get-quotation" className="bg-[#C5A46D] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#E6C200] transition">
              Get a Quotation
            </Link>
            <a href="#countries" className="border border-[#C5A46D] text-[#C5A46D] px-6 py-3 rounded-xl font-semibold hover:bg-[#C5A46D] hover:text-black transition">
              Explore Countries
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden md:flex gap-6">
          {[["14", "Countries"], ["15+", "Destinations"], ["44M", "People"]].map(([num, label], i) => (
            <div key={i} className="bg-black/50 backdrop-blur-sm border border-[#C5A46D]/40 rounded-2xl px-5 py-3 text-center">
              <p className="text-[#C5A46D] font-bold text-2xl">{num}</p>
              <p className="text-gray-400 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COUNTRIES */}
      <section id="countries" className="px-6 md:px-20 py-16">
        <div className="text-center mb-12" data-aos="fade-up">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">Where Do You Want To Go?</span>
          <h2 className="text-4xl font-bold text-white mt-2">Choose a Destination</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {countriesData.map((country, idx) => (
            <div
              key={idx}
              onClick={() => handleCountryClick(country.name)}
              className={`relative cursor-pointer rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300 ${selectedCountry === country.name ? "ring-4 ring-[#C5A46D]" : ""}`}
              data-aos="fade-up"
            >
              <img src={country.img} alt={country.name} className="w-full h-36 object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-sm font-bold text-[#C5A46D] text-center drop-shadow-lg px-2">{country.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCES */}
      {selectedCountry && experiencesData[selectedCountry] && (
        <section ref={experiencesRef} className="px-6 md:px-20 py-16 bg-[#0a0a0a]">
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">Experiences</span>
              <h2 className="text-3xl font-bold text-white mt-1">Top Experiences in {selectedCountry}</h2>
            </div>
            <button
              onClick={() => setSelectedCountry(null)}
              className="text-sm border border-[#C5A46D] text-[#C5A46D] px-4 py-2 rounded-lg hover:bg-[#C5A46D] hover:text-black transition"
            >
              ✕ Close
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {experiencesData[selectedCountry].map((exp, idx) => (
              <div
                key={idx}
                className="bg-[#111] rounded-3xl overflow-hidden shadow-2xl hover:scale-105 transition duration-300 group"
                data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
              >
                <div className="relative overflow-hidden h-56">
                  <img src={exp.img} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 text-lg font-bold text-[#C5A46D]">{exp.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-400 text-sm mb-2">📍 {exp.location}</p>
                  <p className="text-gray-500 text-sm mb-5">{exp.desc}</p>
                  <Link to="/get-quotation" className="block text-center bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition">
                    Get a Quotation
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
