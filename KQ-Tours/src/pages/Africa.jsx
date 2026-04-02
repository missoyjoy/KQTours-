// src/pages/Africa.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImg from "../assets/Africa.jpg";
import safariImg1 from "../assets/safari1.jpg";
import safariImg2 from "../assets/safari2.jpg";
import safariImg3 from "../assets/safari3.jpg";
import safariImg4 from "../assets/safari4.jpg";
import safariImg5 from "../assets/safari5.jpg";
import safariImg6 from "../assets/safari6.jpg";
import safariImg7 from "../assets/safari7.jpg";
import safariImg8 from "../assets/safari8.jpg";
import safariImg9 from "../assets/safari9.jpg";
import safariImg10 from "../assets/safari10.jpg";
import safariImg11 from "../assets/safari11.jpg";
import beachImg from "../assets/beach.jpg";
import beachImg2 from "../assets/beach2.jpg";
import mountainImg from "../assets/mountain.jpg";
import mountainImg2 from "../assets/mountain2.jpg";
import desertImg1 from "../assets/desert1.jpg";
import desertImg2 from "../assets/desert2.jpg";
import islandImg1 from "../assets/island1.jpg";
import islandImg2 from "../assets/island2.jpg";
import volcanoImg from "../assets/volcano1.jpg";
import rainforestImg from "../assets/rainforest1.jpg";
import cruiseImg from "../assets/cruise1.jpg";
import adventureImg from "../assets/adventure.jpg";
import cityImg from "../assets/city1.jpg";

const countriesData = [
  { name: "Kenya", img: safariImg1 },
  { name: "Tanzania", img: safariImg2 },
  { name: "South Africa", img: safariImg3 },
  { name: "Egypt", img: desertImg1 },
  { name: "Morocco", img: desertImg2 },
  { name: "Uganda", img: rainforestImg },
  { name: "Rwanda", img: safariImg4 },
  { name: "Botswana", img: safariImg5 },
  { name: "Namibia", img: safariImg6 },
  { name: "Zanzibar", img: beachImg },
  { name: "Seychelles", img: islandImg1 },
  { name: "Mauritius", img: islandImg2 },
  { name: "Ethiopia", img: safariImg7 },
  { name: "Zimbabwe", img: adventureImg },
  { name: "Mozambique", img: beachImg2 },
];

const experiencesData = {
  Kenya: [
    { title: "Maasai Mara Safari", location: "Maasai Mara, Kenya", desc: "Witness the Great Migration and encounter the Big Five in their natural habitat.", img: safariImg1 },
    { title: "Hot Air Balloon Safari", location: "Maasai Mara, Kenya", desc: "Float above the savannah at sunrise for a bird's-eye view of wildlife below.", img: safariImg8 },
    { title: "Elephant Sanctuary", location: "Amboseli, Kenya", desc: "Walk alongside gentle giants with snow-capped Kilimanjaro as your backdrop.", img: safariImg7 },
    { title: "Flamingo Lake", location: "Lake Nakuru, Kenya", desc: "Witness millions of pink flamingos painting the lake in a stunning spectacle.", img: safariImg9 },
    { title: "City Exploration", location: "Nairobi, Kenya", desc: "Discover Kenya's vibrant capital blending modern culture with rich heritage.", img: cityImg },
    { title: "Coastal Getaway", location: "Diani Beach, Kenya", desc: "Relax on pristine white-sand beaches along Kenya's stunning coastline.", img: beachImg },
  ],
  Tanzania: [
    { title: "Kilimanjaro Trek", location: "Mount Kilimanjaro, Tanzania", desc: "Conquer Africa's highest peak and enjoy panoramic views from the roof of Africa.", img: mountainImg },
    { title: "Serengeti Safari", location: "Serengeti, Tanzania", desc: "Experience the world's greatest wildlife spectacle on the endless plains.", img: safariImg2 },
    { title: "Ngorongoro Crater", location: "Ngorongoro, Tanzania", desc: "Descend into the world's largest intact volcanic caldera teeming with wildlife.", img: volcanoImg },
    { title: "Zanzibar Beach", location: "Zanzibar, Tanzania", desc: "Explore the spice island's turquoise waters and historic Stone Town.", img: beachImg2 },
    { title: "Volcano Trekking", location: "Ol Doinyo Lengai, Tanzania", desc: "Trek to the rim of an active volcano and witness a glowing lava lake.", img: volcanoImg },
    { title: "Chimpanzee Trekking", location: "Gombe Stream, Tanzania", desc: "Follow chimpanzees through lush forests in Jane Goodall's famous research site.", img: rainforestImg },
  ],
  "South Africa": [
    { title: "Kruger Safari", location: "Kruger National Park, South Africa", desc: "Spot the Big Five in one of Africa's largest and most famous game reserves.", img: safariImg3 },
    { title: "Whale Watching", location: "Hermanus, South Africa", desc: "Watch southern right whales breach and play just meters from the shore.", img: islandImg2 },
    { title: "Cape Town City Tour", location: "Cape Town, South Africa", desc: "Explore the Mother City — Table Mountain, Cape Point, and the V&A Waterfront.", img: cityImg },
    { title: "Garden Route", location: "Western Cape, South Africa", desc: "Drive one of the world's most scenic coastal routes through forests and lagoons.", img: mountainImg2 },
    { title: "Boulders Beach Penguins", location: "Simon's Town, South Africa", desc: "Walk among a colony of African penguins on a beautiful sheltered beach.", img: safariImg10 },
    { title: "Wine Tours", location: "Stellenbosch, South Africa", desc: "Taste world-class wines amid stunning mountain and vineyard scenery.", img: safariImg11 },
  ],
  Egypt: [
    { title: "Pyramids of Giza", location: "Giza, Egypt", desc: "Stand before one of the Seven Wonders of the Ancient World and the Great Sphinx.", img: desertImg1 },
    { title: "Nile River Cruise", location: "Luxor to Aswan, Egypt", desc: "Sail along the world's longest river past ancient temples and timeless landscapes.", img: cruiseImg },
    { title: "Valley of the Kings", location: "Luxor, Egypt", desc: "Explore the royal tombs of pharaohs including the legendary Tutankhamun.", img: desertImg2 },
    { title: "Red Sea Diving", location: "Hurghada & Sharm El Sheikh, Egypt", desc: "Dive into vibrant coral reefs and swim with dolphins and reef sharks.", img: beachImg },
    { title: "Desert Safari", location: "Sahara Desert, Egypt", desc: "Ride camels across golden dunes and sleep under a blanket of stars.", img: desertImg1 },
    { title: "Alexandria Tour", location: "Alexandria, Egypt", desc: "Discover the ancient city of Alexander the Great along the Mediterranean coast.", img: cityImg },
  ],
  Morocco: [
    { title: "Sahara Desert Camp", location: "Merzouga, Morocco", desc: "Ride camels into the Sahara and spend the night in a luxury desert camp.", img: desertImg2 },
    { title: "Marrakech Medina", location: "Marrakech, Morocco", desc: "Get lost in the vibrant souks, palaces, and gardens of the Red City.", img: cityImg },
    { title: "Atlas Mountains Trek", location: "High Atlas, Morocco", desc: "Hike through Berber villages and dramatic mountain landscapes.", img: mountainImg },
    { title: "Chefchaouen Blue City", location: "Chefchaouen, Morocco", desc: "Wander through the enchanting blue-painted streets of this mountain town.", img: safariImg5 },
    { title: "Fes Medina Tour", location: "Fes, Morocco", desc: "Explore the world's largest car-free urban area and ancient tanneries.", img: safariImg6 },
    { title: "Coastal Escape", location: "Essaouira, Morocco", desc: "Enjoy the laid-back Atlantic coast town with its windswept beaches and ramparts.", img: beachImg2 },
  ],
  Uganda: [
    { title: "Gorilla Trekking", location: "Bwindi Impenetrable Forest, Uganda", desc: "Come face to face with endangered mountain gorillas in their lush forest home.", img: rainforestImg },
    { title: "Chimpanzee Tracking", location: "Kibale Forest, Uganda", desc: "Track habituated chimpanzees through one of Africa's richest primate habitats.", img: safariImg4 },
    { title: "Murchison Falls", location: "Murchison Falls NP, Uganda", desc: "Watch the Nile force itself through a narrow gorge in a thunderous waterfall.", img: adventureImg },
    { title: "Queen Elizabeth NP", location: "Western Uganda", desc: "Spot tree-climbing lions, hippos, and elephants in this diverse national park.", img: safariImg2 },
    { title: "Source of the Nile", location: "Jinja, Uganda", desc: "Visit the legendary source of the world's longest river and go white-water rafting.", img: cruiseImg },
    { title: "Rwenzori Mountains", location: "Rwenzori, Uganda", desc: "Trek the Mountains of the Moon through glaciers, moorlands, and alpine meadows.", img: mountainImg2 },
  ],
  Rwanda: [
    { title: "Gorilla Night Stay", location: "Volcanoes NP, Rwanda", desc: "Stay overnight near gorilla habitats for an unforgettable dawn encounter.", img: rainforestImg },
    { title: "Akagera Safari", location: "Akagera NP, Rwanda", desc: "Spot the Big Five in Rwanda's only savannah national park.", img: safariImg3 },
    { title: "Kigali City Tour", location: "Kigali, Rwanda", desc: "Explore one of Africa's cleanest and most organized capital cities.", img: cityImg },
    { title: "Nyungwe Forest", location: "Nyungwe, Rwanda", desc: "Walk the canopy walkway above one of Africa's oldest rainforests.", img: safariImg5 },
    { title: "Lake Kivu", location: "Gisenyi, Rwanda", desc: "Relax on the shores of one of Africa's Great Lakes with stunning volcanic scenery.", img: islandImg1 },
    { title: "Cultural Village Tour", location: "Musanze, Rwanda", desc: "Experience traditional Rwandan culture, dance, and cuisine.", img: safariImg6 },
  ],
  Botswana: [
    { title: "Okavango Delta", location: "Okavango, Botswana", desc: "Glide through the world's largest inland delta on a traditional mokoro canoe.", img: safariImg4 },
    { title: "Chobe Safari", location: "Chobe NP, Botswana", desc: "Witness the world's largest elephant population along the Chobe River.", img: safariImg7 },
    { title: "Makgadikgadi Pans", location: "Makgadikgadi, Botswana", desc: "Explore one of the world's largest salt flats and meet meerkats up close.", img: desertImg1 },
    { title: "Moremi Game Reserve", location: "Moremi, Botswana", desc: "Experience one of Africa's finest wildlife sanctuaries in the Okavango Delta.", img: safariImg8 },
    { title: "Kalahari Desert", location: "Kalahari, Botswana", desc: "Track San Bushmen and spot desert-adapted wildlife in the red Kalahari sands.", img: desertImg2 },
    { title: "River Safari", location: "Linyanti, Botswana", desc: "Cruise along remote waterways spotting hippos, crocs, and rare birds.", img: cruiseImg },
  ],
  Namibia: [
    { title: "Sossusvlei Dunes", location: "Sossusvlei, Namibia", desc: "Climb the world's tallest sand dunes and witness the iconic Dead Vlei.", img: desertImg1 },
    { title: "Etosha Safari", location: "Etosha NP, Namibia", desc: "Watch cheetahs, lions, and rhinos gather at waterholes in this iconic park.", img: safariImg6 },
    { title: "Skeleton Coast", location: "Skeleton Coast, Namibia", desc: "Explore one of the world's most remote and dramatic coastlines.", img: beachImg2 },
    { title: "Dune Boarding", location: "Swakopmund, Namibia", desc: "Slide down massive sand dunes in a thrilling desert adventure.", img: adventureImg },
    { title: "Fish River Canyon", location: "Fish River Canyon, Namibia", desc: "Hike through the world's second largest canyon in a dramatic landscape.", img: mountainImg },
    { title: "Himba Village", location: "Kaokoland, Namibia", desc: "Visit the semi-nomadic Himba people and learn about their ancient traditions.", img: safariImg9 },
  ],
  Zanzibar: [
    { title: "Beach Relaxation", location: "Nungwi Beach, Zanzibar", desc: "Unwind on stunning white-sand beaches with crystal-clear turquoise waters.", img: beachImg },
    { title: "Stone Town Tour", location: "Stone Town, Zanzibar", desc: "Explore the UNESCO World Heritage Site with its Arab, Persian, and African influences.", img: cityImg },
    { title: "Spice Tour", location: "Zanzibar Island", desc: "Discover the island's famous spice plantations — cloves, vanilla, and cinnamon.", img: safariImg10 },
    { title: "Dolphin Snorkeling", location: "Kizimkazi, Zanzibar", desc: "Swim with wild dolphins in the warm Indian Ocean waters.", img: islandImg1 },
    { title: "Prison Island", location: "Changuu Island, Zanzibar", desc: "Visit giant Aldabra tortoises on this historic island just off the coast.", img: islandImg2 },
    { title: "Sunset Dhow Cruise", location: "Zanzibar Channel", desc: "Sail on a traditional wooden dhow as the sun sets over the Indian Ocean.", img: cruiseImg },
  ],
  Seychelles: [
    { title: "Island Hopping", location: "Mahé, Praslin & La Digue", desc: "Explore three stunning islands each with unique beaches and granite boulders.", img: islandImg1 },
    { title: "Snorkeling & Diving", location: "Sainte Anne Marine Park", desc: "Discover vibrant coral reefs and swim with sea turtles and reef fish.", img: beachImg },
    { title: "Vallée de Mai", location: "Praslin, Seychelles", desc: "Walk through a primeval forest home to the rare coco de mer palm.", img: rainforestImg },
    { title: "Anse Source d'Argent", location: "La Digue, Seychelles", desc: "Visit one of the world's most photographed beaches with iconic granite boulders.", img: beachImg2 },
    { title: "Luxury Resort Stay", location: "North Island, Seychelles", desc: "Indulge in world-class luxury on a private island paradise.", img: islandImg2 },
    { title: "Whale Shark Encounter", location: "Outer Islands, Seychelles", desc: "Swim alongside the world's largest fish in pristine open waters.", img: safariImg11 },
  ],
  Mauritius: [
    { title: "Beach Paradise", location: "Belle Mare, Mauritius", desc: "Relax on some of the Indian Ocean's most beautiful lagoon beaches.", img: beachImg },
    { title: "Underwater Waterfall", location: "Le Morne, Mauritius", desc: "Witness the stunning optical illusion of an underwater waterfall from above.", img: islandImg1 },
    { title: "Black River Gorges", location: "Black River, Mauritius", desc: "Hike through lush national park home to rare endemic birds and plants.", img: mountainImg },
    { title: "Catamaran Cruise", location: "Mauritius Coast", desc: "Sail around the island on a luxury catamaran with snorkeling stops.", img: cruiseImg },
    { title: "Chamarel Coloured Earths", location: "Chamarel, Mauritius", desc: "Marvel at the natural phenomenon of seven differently coloured volcanic soils.", img: desertImg2 },
    { title: "Dolphin Swimming", location: "Tamarin Bay, Mauritius", desc: "Swim with wild spinner dolphins in the warm turquoise waters.", img: safariImg9 },
  ],
  Ethiopia: [
    { title: "Lalibela Rock Churches", location: "Lalibela, Ethiopia", desc: "Explore 11 medieval monolithic churches carved directly into the rock.", img: safariImg7 },
    { title: "Simien Mountains", location: "Simien Mountains NP, Ethiopia", desc: "Trek through dramatic highland scenery and spot endemic gelada baboons.", img: mountainImg2 },
    { title: "Danakil Depression", location: "Afar, Ethiopia", desc: "Visit one of the hottest and most alien landscapes on Earth with lava lakes.", img: volcanoImg },
    { title: "Omo Valley Tribes", location: "Omo Valley, Ethiopia", desc: "Meet the diverse indigenous tribes of the Omo Valley with their rich traditions.", img: safariImg8 },
    { title: "Addis Ababa City Tour", location: "Addis Ababa, Ethiopia", desc: "Discover Ethiopia's vibrant capital, its museums, markets, and cuisine.", img: cityImg },
    { title: "Lake Tana Monasteries", location: "Lake Tana, Ethiopia", desc: "Visit ancient island monasteries on Ethiopia's largest lake.", img: islandImg1 },
  ],
  Zimbabwe: [
    { title: "Victoria Falls", location: "Victoria Falls, Zimbabwe", desc: "Stand before the world's largest waterfall — the Smoke that Thunders.", img: adventureImg },
    { title: "Hwange Safari", location: "Hwange NP, Zimbabwe", desc: "Spot massive elephant herds and diverse wildlife in Zimbabwe's largest park.", img: safariImg3 },
    { title: "Bungee Jumping", location: "Victoria Falls Bridge, Zimbabwe", desc: "Leap off the iconic bridge over the Zambezi gorge for the ultimate thrill.", img: adventureImg },
    { title: "Great Zimbabwe Ruins", location: "Masvingo, Zimbabwe", desc: "Explore the ancient stone city that gave Zimbabwe its name.", img: desertImg1 },
    { title: "Mana Pools", location: "Mana Pools NP, Zimbabwe", desc: "Walk on foot with elephants and lions in this UNESCO World Heritage Site.", img: safariImg4 },
    { title: "Zambezi River Cruise", location: "Zambezi River, Zimbabwe", desc: "Cruise the Zambezi at sunset watching hippos, crocs, and elephants.", img: cruiseImg },
  ],
  Mozambique: [
    { title: "Bazaruto Archipelago", location: "Bazaruto, Mozambique", desc: "Snorkel with dugongs and manta rays in a pristine marine national park.", img: islandImg2 },
    { title: "Tofo Beach Diving", location: "Tofo, Mozambique", desc: "Dive with whale sharks and manta rays off one of Africa's best dive sites.", img: beachImg2 },
    { title: "Maputo City Tour", location: "Maputo, Mozambique", desc: "Explore the charming capital with its Portuguese colonial architecture.", img: cityImg },
    { title: "Gorongosa NP", location: "Gorongosa, Mozambique", desc: "Witness one of Africa's greatest wildlife recovery stories in action.", img: safariImg5 },
    { title: "Quirimbas Archipelago", location: "Quirimbas, Mozambique", desc: "Discover remote coral islands with pristine reefs and historic ruins.", img: islandImg1 },
    { title: "Pemba Beach", location: "Pemba, Mozambique", desc: "Relax on untouched beaches in one of Africa's most unspoiled coastal towns.", img: beachImg },
  ],
};

export default function Africa() {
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
        <img src={heroImg} alt="Africa" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl" data-aos="fade-right">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">The Heart of the Earth</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-3 mb-5">
            Explore <span className="text-[#C5A46D]">Africa</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            From the sweeping savannahs of the Serengeti to the ancient pyramids of Egypt — Africa is a continent of endless wonder, raw beauty, and unforgettable experiences.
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
          {[["54", "Countries"], ["15+", "Destinations"], ["1B+", "Wildlife Species"]].map(([num, label], i) => (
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
          <h2 className="text-4xl font-bold text-white mt-2">Choose a Country</h2>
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
