// src/pages/NorthAmerica.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImg from "../assets/NorthAmerica.png";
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
import skiingImg from "../assets/skiing.jpg";
import hikingImg from "../assets/hiking.jpg";
import desertImg1 from "../assets/desert1.jpg";
import desertImg2 from "../assets/desert2.jpg";
import islandImg1 from "../assets/island1.jpg";
import islandImg2 from "../assets/island2.jpg";
import rainforestImg from "../assets/rainforest1.jpg";
import rainforestImg2 from "../assets/rainforest2.jpg";
import safariImg from "../assets/safari1.jpg";
import volcanoImg from "../assets/volcano1.jpg";
import wineImg from "../assets/wine.jpg";
import wellnessImg from "../assets/wellness.jpg";
import golfImg from "../assets/golf.jpg";

const countriesData = [
  { name: "USA", img: cityImg },
  { name: "Canada", img: mountainImg },
  { name: "Mexico", img: desertImg1 },
  { name: "Cuba", img: beachImg },
  { name: "Bahamas", img: islandImg1 },
  { name: "Jamaica", img: beachImg2 },
  { name: "Costa Rica", img: rainforestImg },
  { name: "Panama", img: rainforestImg2 },
  { name: "Dominican Republic", img: islandImg2 },
  { name: "Puerto Rico", img: beachImg },
  { name: "Guatemala", img: volcanoImg },
  { name: "Belize", img: adventureImg },
  { name: "Honduras", img: adventureImg2 },
  { name: "Trinidad & Tobago", img: cultureImg },
  { name: "Greenland", img: mountainImg2 },
];

const experiencesData = {
  USA: [
    { title: "New York City Tour", location: "New York, USA", desc: "Explore Times Square, Central Park, the Statue of Liberty, and world-class museums.", img: cityImg },
    { title: "Grand Canyon Trek", location: "Arizona, USA", desc: "Hike into one of the world's most awe-inspiring natural wonders.", img: desertImg1 },
    { title: "Yellowstone National Park", location: "Wyoming, USA", desc: "Witness geysers, hot springs, and incredible wildlife in America's first national park.", img: adventureImg },
    { title: "Las Vegas Experience", location: "Nevada, USA", desc: "Experience the dazzling entertainment, casinos, and shows of the Entertainment Capital.", img: cityImg2 },
    { title: "Hawaii Beach & Volcano", location: "Hawaii, USA", desc: "Relax on stunning beaches and hike active volcanoes on the Big Island.", img: volcanoImg },
    { title: "Ski Colorado", location: "Aspen & Vail, USA", desc: "Hit world-class ski slopes in the Rocky Mountains of Colorado.", img: skiingImg },
  ],
  Canada: [
    { title: "Niagara Falls", location: "Ontario, Canada", desc: "Stand before the thundering power of one of the world's most famous waterfalls.", img: adventureImg2 },
    { title: "Banff National Park", location: "Alberta, Canada", desc: "Explore turquoise lakes, glaciers, and stunning Rocky Mountain scenery.", img: mountainImg },
    { title: "Vancouver City Tour", location: "Vancouver, Canada", desc: "Discover one of the world's most livable cities surrounded by mountains and ocean.", img: cityImg },
    { title: "Northern Lights Yukon", location: "Yukon, Canada", desc: "Chase the Aurora Borealis across Canada's vast and pristine wilderness.", img: adventureImg },
    { title: "Quebec Winter Carnival", location: "Quebec City, Canada", desc: "Experience the world's largest winter carnival in a stunning French-Canadian city.", img: cultureImg },
    { title: "Ski Whistler", location: "Whistler, Canada", desc: "Ski North America's largest ski resort with over 200 marked runs.", img: skiingImg },
  ],
  Mexico: [
    { title: "Chichen Itza", location: "Yucatan, Mexico", desc: "Explore the ancient Mayan pyramid — one of the New Seven Wonders of the World.", img: historyImg },
    { title: "Cancun Beach", location: "Cancun, Mexico", desc: "Relax on stunning white-sand beaches along the turquoise Caribbean coast.", img: beachImg },
    { title: "Mexico City Tour", location: "Mexico City, Mexico", desc: "Discover the vibrant capital with its Aztec ruins, museums, and street food.", img: cityImg2 },
    { title: "Tulum Ruins", location: "Tulum, Mexico", desc: "Visit ancient Mayan ruins perched dramatically above the Caribbean Sea.", img: historyImg2 },
    { title: "Copper Canyon", location: "Chihuahua, Mexico", desc: "Explore a canyon system larger and deeper than the Grand Canyon.", img: desertImg2 },
    { title: "Oaxaca Culture Tour", location: "Oaxaca, Mexico", desc: "Immerse yourself in indigenous culture, cuisine, and Day of the Dead traditions.", img: cultureImg2 },
  ],
  Cuba: [
    { title: "Havana City Tour", location: "Havana, Cuba", desc: "Stroll through colorful colonial streets, classic cars, and vibrant salsa culture.", img: cultureImg },
    { title: "Varadero Beach", location: "Varadero, Cuba", desc: "Relax on one of the Caribbean's most beautiful white-sand beaches.", img: beachImg2 },
    { title: "Trinidad Colonial Town", location: "Trinidad, Cuba", desc: "Explore the best-preserved colonial town in the Caribbean.", img: historyImg },
    { title: "Viñales Valley", location: "Pinar del Río, Cuba", desc: "Hike through stunning limestone hills and tobacco plantations.", img: mountainImg },
    { title: "Cuban Salsa & Music", location: "Santiago de Cuba", desc: "Experience the birthplace of son music and Cuba's most vibrant carnival.", img: cultureImg2 },
    { title: "Bay of Pigs Diving", location: "Playa Girón, Cuba", desc: "Dive in crystal-clear waters with stunning coral reefs and marine life.", img: islandImg1 },
  ],
  Bahamas: [
    { title: "Nassau Island Hopping", location: "Nassau, Bahamas", desc: "Hop between stunning islands with pink-sand beaches and crystal waters.", img: islandImg1 },
    { title: "Swimming Pigs", location: "Exuma, Bahamas", desc: "Swim with the famous wild pigs on a stunning uninhabited island.", img: beachImg },
    { title: "Atlantis Resort", location: "Paradise Island, Bahamas", desc: "Experience the iconic resort with water parks, casinos, and marine exhibits.", img: islandImg2 },
    { title: "Snorkeling & Diving", location: "Andros, Bahamas", desc: "Explore the world's third largest barrier reef and stunning blue holes.", img: adventureImg },
    { title: "Luxury Yacht Charter", location: "Exuma Cays, Bahamas", desc: "Sail through the stunning Exuma Cays on a private luxury yacht.", img: cruiseImg },
    { title: "Beach Relaxation", location: "Harbour Island, Bahamas", desc: "Unwind on the famous pink-sand beach of Harbour Island.", img: beachImg2 },
  ],
  Jamaica: [
    { title: "Dunn's River Falls", location: "Ocho Rios, Jamaica", desc: "Climb the iconic terraced waterfalls cascading into the Caribbean Sea.", img: adventureImg2 },
    { title: "Montego Bay Beach", location: "Montego Bay, Jamaica", desc: "Relax on stunning beaches and enjoy Jamaica's famous resort strip.", img: beachImg },
    { title: "Bob Marley Museum", location: "Kingston, Jamaica", desc: "Visit the legendary reggae icon's home and learn about his life and legacy.", img: cultureImg },
    { title: "Blue Mountains Trek", location: "Blue Mountains, Jamaica", desc: "Hike through lush coffee plantations to the peak of the Blue Mountains.", img: mountainImg2 },
    { title: "Negril Seven Mile Beach", location: "Negril, Jamaica", desc: "Enjoy one of the Caribbean's most beautiful and laid-back beaches.", img: beachImg2 },
    { title: "Rafting on the Rio Grande", location: "Portland, Jamaica", desc: "Float down the Rio Grande on a bamboo raft through lush tropical scenery.", img: rainforestImg },
  ],
  "Costa Rica": [
    { title: "Arenal Volcano", location: "Arenal, Costa Rica", desc: "Hike around an active volcano and soak in natural hot springs at its base.", img: volcanoImg },
    { title: "Rainforest Zip-lining", location: "Monteverde, Costa Rica", desc: "Soar through the cloud forest canopy on thrilling zip-lines.", img: rainforestImg },
    { title: "Manuel Antonio Beach", location: "Manuel Antonio, Costa Rica", desc: "Relax on stunning beaches and spot monkeys, sloths, and toucans.", img: beachImg },
    { title: "White Water Rafting", location: "Pacuare River, Costa Rica", desc: "Raft through world-class rapids surrounded by pristine jungle.", img: adventureImg },
    { title: "Tortuguero Turtle Tour", location: "Tortuguero, Costa Rica", desc: "Watch giant sea turtles nest on the beach in this remote jungle paradise.", img: rainforestImg2 },
    { title: "Corcovado Wildlife", location: "Corcovado NP, Costa Rica", desc: "Trek through the most biodiverse place on Earth and spot jaguars and tapirs.", img: safariImg },
  ],
  Panama: [
    { title: "Panama Canal Tour", location: "Panama City, Panama", desc: "Watch massive ships pass through one of the world's greatest engineering feats.", img: historyImg },
    { title: "San Blas Islands", location: "San Blas, Panama", desc: "Explore pristine Caribbean islands governed by the indigenous Kuna people.", img: islandImg1 },
    { title: "Panama City Tour", location: "Panama City, Panama", desc: "Discover the stunning skyline, Casco Viejo, and vibrant culture.", img: cityImg2 },
    { title: "Bocas del Toro", location: "Bocas del Toro, Panama", desc: "Explore a stunning Caribbean archipelago with beaches, reefs, and wildlife.", img: beachImg2 },
    { title: "Cloud Forest Trek", location: "Boquete, Panama", desc: "Hike through misty cloud forests and spot the resplendent quetzal bird.", img: rainforestImg },
    { title: "Whale Watching", location: "Gulf of Chiriquí, Panama", desc: "Watch humpback whales breach in Panama's Pacific marine park.", img: islandImg2 },
  ],
  "Dominican Republic": [
    { title: "Punta Cana Beach", location: "Punta Cana, Dominican Republic", desc: "Relax on stunning white-sand beaches with crystal-clear Caribbean waters.", img: beachImg },
    { title: "Santo Domingo Colonial", location: "Santo Domingo, Dominican Republic", desc: "Explore the oldest European city in the Americas with stunning colonial architecture.", img: historyImg2 },
    { title: "Samaná Whale Watching", location: "Samaná, Dominican Republic", desc: "Watch humpback whales in one of the world's best whale watching destinations.", img: cruiseImg2 },
    { title: "27 Waterfalls", location: "Damajagua, Dominican Republic", desc: "Slide and jump through 27 stunning natural waterfalls in the jungle.", img: adventureImg2 },
    { title: "Golf & Luxury Resorts", location: "Casa de Campo, Dominican Republic", desc: "Play world-class golf and enjoy luxury resort living in the Caribbean.", img: golfImg },
    { title: "Island Hopping", location: "Saona Island, Dominican Republic", desc: "Visit the stunning Saona Island with its natural pools and white beaches.", img: islandImg2 },
  ],
  "Puerto Rico": [
    { title: "Old San Juan Tour", location: "San Juan, Puerto Rico", desc: "Explore the colorful colonial streets and massive Spanish fortresses.", img: historyImg },
    { title: "El Yunque Rainforest", location: "El Yunque, Puerto Rico", desc: "Hike through the only tropical rainforest in the US National Forest system.", img: rainforestImg2 },
    { title: "Bioluminescent Bay", location: "Vieques, Puerto Rico", desc: "Kayak through glowing bioluminescent waters in one of the world's brightest bays.", img: adventureImg },
    { title: "Beach Relaxation", location: "Flamenco Beach, Puerto Rico", desc: "Relax on one of the Caribbean's most beautiful crescent-shaped beaches.", img: beachImg2 },
    { title: "Culebra Island", location: "Culebra, Puerto Rico", desc: "Discover pristine beaches and excellent snorkeling on this unspoiled island.", img: islandImg1 },
    { title: "Puerto Rican Food Tour", location: "San Juan, Puerto Rico", desc: "Taste mofongo, lechón, and other iconic Puerto Rican dishes.", img: cultureImg2 },
  ],
  Guatemala: [
    { title: "Tikal Mayan Ruins", location: "Petén, Guatemala", desc: "Explore the ancient Mayan city rising above the jungle canopy.", img: historyImg },
    { title: "Lake Atitlán", location: "Sololá, Guatemala", desc: "Visit the world's most beautiful lake surrounded by three volcanoes.", img: mountainImg },
    { title: "Antigua Colonial City", location: "Antigua, Guatemala", desc: "Wander through the stunning baroque colonial city with volcano backdrops.", img: historyImg2 },
    { title: "Volcano Trekking", location: "Acatenango, Guatemala", desc: "Hike to the summit of Acatenango and watch the neighboring Fuego erupt.", img: volcanoImg },
    { title: "Chichicastenango Market", location: "Chichicastenango, Guatemala", desc: "Experience one of Latin America's most vibrant indigenous markets.", img: cultureImg },
    { title: "Semuc Champey", location: "Alta Verapaz, Guatemala", desc: "Swim in stunning natural limestone pools in the heart of the jungle.", img: adventureImg2 },
  ],
  Belize: [
    { title: "Great Blue Hole Diving", location: "Lighthouse Reef, Belize", desc: "Dive into the world's largest underwater sinkhole — a UNESCO World Heritage Site.", img: adventureImg },
    { title: "Mayan Ruins", location: "Caracol, Belize", desc: "Explore ancient Mayan temples deep in the jungle of western Belize.", img: historyImg2 },
    { title: "Belize Barrier Reef", location: "Ambergris Caye, Belize", desc: "Snorkel and dive the second largest barrier reef in the world.", img: islandImg1 },
    { title: "Jungle Zip-lining", location: "Cayo District, Belize", desc: "Soar through the jungle canopy on thrilling zip-lines.", img: rainforestImg },
    { title: "Cave Tubing", location: "Nohoch Che'en, Belize", desc: "Float through ancient Mayan ceremonial caves on an inner tube.", img: adventureImg2 },
    { title: "Caye Caulker Island", location: "Caye Caulker, Belize", desc: "Relax on a laid-back Caribbean island with the motto 'Go Slow'.", img: beachImg },
  ],
  Honduras: [
    { title: "Copán Mayan Ruins", location: "Copán, Honduras", desc: "Explore the most artistically refined of all Mayan cities.", img: historyImg },
    { title: "Bay Islands Diving", location: "Roatán, Honduras", desc: "Dive the Mesoamerican Barrier Reef — one of the world's best dive sites.", img: islandImg2 },
    { title: "Roatán Beach", location: "Roatán, Honduras", desc: "Relax on stunning Caribbean beaches on this beautiful Bay Island.", img: beachImg2 },
    { title: "Pico Bonito Trek", location: "La Ceiba, Honduras", desc: "Hike through one of Central America's most biodiverse national parks.", img: rainforestImg2 },
    { title: "Utila Island", location: "Utila, Honduras", desc: "Dive with whale sharks and explore this budget-friendly Caribbean island.", img: adventureImg },
    { title: "Tegucigalpa City Tour", location: "Tegucigalpa, Honduras", desc: "Discover Honduras's capital with its colonial churches and vibrant markets.", img: cityImg2 },
  ],
  "Trinidad & Tobago": [
    { title: "Trinidad Carnival", location: "Port of Spain, Trinidad", desc: "Experience one of the world's greatest carnivals with steel pan and soca music.", img: cultureImg },
    { title: "Tobago Beach", location: "Pigeon Point, Tobago", desc: "Relax on one of the Caribbean's most beautiful and unspoiled beaches.", img: beachImg },
    { title: "Asa Wright Nature Centre", location: "Arima, Trinidad", desc: "Birdwatch in a stunning rainforest reserve with over 400 bird species.", img: rainforestImg },
    { title: "Nylon Pool", location: "Buccoo Reef, Tobago", desc: "Swim in a natural shallow pool in the middle of the Caribbean Sea.", img: islandImg1 },
    { title: "Pitch Lake", location: "La Brea, Trinidad", desc: "Visit the world's largest natural deposit of asphalt — a geological wonder.", img: desertImg2 },
    { title: "Maracas Beach", location: "Maracas Bay, Trinidad", desc: "Enjoy Trinidad's most popular beach and taste the famous bake and shark.", img: beachImg2 },
  ],
  Greenland: [
    { title: "Iceberg Safari", location: "Ilulissat, Greenland", desc: "Sail among the world's most spectacular icebergs calving from the Sermeq Kujalleq glacier.", img: adventureImg },
    { title: "Northern Lights", location: "Nuuk, Greenland", desc: "Witness the Aurora Borealis dancing over Greenland's dramatic Arctic landscape.", img: adventureImg2 },
    { title: "Dog Sledding", location: "Sisimiut, Greenland", desc: "Mush through the Arctic wilderness on a traditional Greenlandic dog sled.", img: mountainImg2 },
    { title: "Whale Watching", location: "Disko Bay, Greenland", desc: "Spot humpback, fin, and minke whales in the rich Arctic waters.", img: cruiseImg2 },
    { title: "Glacier Hiking", location: "Russell Glacier, Greenland", desc: "Trek across the edge of the Greenland Ice Sheet — the world's second largest.", img: mountainImg },
    { title: "Inuit Culture Tour", location: "Qaqortoq, Greenland", desc: "Learn about ancient Inuit traditions, hunting, and Arctic survival skills.", img: cultureImg2 },
  ],
};

export default function NorthAmerica() {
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
        <img src={heroImg} alt="North America" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl" data-aos="fade-right">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">Land of Endless Adventure</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-3 mb-5">
            Explore <span className="text-[#C5A46D]">North America</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            From the skyscrapers of New York to the beaches of the Caribbean, the Rockies to the rainforests of Costa Rica — North America is a continent of breathtaking diversity.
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
          {[["23", "Countries"], ["15+", "Destinations"], ["600M", "People"]].map(([num, label], i) => (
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
