// src/pages/Asia.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImg from "../assets/Asia.jpg";
import beachImg from "../assets/beach.jpg";
import beachImg2 from "../assets/beach2.jpg";
import mountainImg from "../assets/mountain.jpg";
import mountainImg2 from "../assets/mountain2.jpg";
import cityImg from "../assets/city1.jpg";
import cityImg2 from "../assets/city.jpg";
import cruiseImg from "../assets/cruise1.jpg";
import cruiseImg2 from "../assets/cruise2.jpg";
import desertImg1 from "../assets/desert1.jpg";
import desertImg2 from "../assets/desert2.jpg";
import islandImg1 from "../assets/island1.jpg";
import islandImg2 from "../assets/island2.jpg";
import adventureImg from "../assets/adventure.jpg";
import adventureImg2 from "../assets/adventure2.jpg";
import volcanoImg from "../assets/volcano1.jpg";
import volcanoImg2 from "../assets/volcano2.jpg";
import rainforestImg from "../assets/rainforest1.jpg";
import rainforestImg2 from "../assets/rainforest2.jpg";
import cultureImg from "../assets/culture.jpg";
import cultureImg2 from "../assets/culture2.jpg";
import historyImg from "../assets/history1.jpg";
import historyImg2 from "../assets/history2.jpg";
import hikingImg from "../assets/hiking.jpg";
import skiingImg from "../assets/skiing.jpg";
import maldivesImg from "../assets/maldives.jpg";
import wellnessImg from "../assets/wellness.jpg";
import hotelImg from "../assets/hotel1.jpg";
import hotelImg2 from "../assets/hotel2.jpg";
import safariImg from "../assets/safari1.jpg";

const countriesData = [
  { name: "Japan", img: historyImg },
  { name: "China", img: historyImg2 },
  { name: "Thailand", img: beachImg },
  { name: "Maldives", img: maldivesImg },
  { name: "Indonesia", img: volcanoImg },
  { name: "India", img: cultureImg },
  { name: "Vietnam", img: rainforestImg },
  { name: "Nepal", img: mountainImg },
  { name: "Singapore", img: cityImg },
  { name: "Malaysia", img: rainforestImg2 },
  { name: "Sri Lanka", img: islandImg1 },
  { name: "Philippines", img: islandImg2 },
  { name: "South Korea", img: cityImg2 },
  { name: "Bhutan", img: mountainImg2 },
  { name: "Dubai", img: desertImg1 },
];

const experiencesData = {
  Japan: [
    { title: "Mount Fuji Trek", location: "Fuji-Hakone-Izu, Japan", desc: "Climb Japan's iconic sacred volcano and watch the sunrise from its summit.", img: mountainImg },
    { title: "Kyoto Temples", location: "Kyoto, Japan", desc: "Wander through ancient temples, bamboo groves, and traditional geisha districts.", img: historyImg },
    { title: "Tokyo City Tour", location: "Tokyo, Japan", desc: "Explore the world's most dynamic city — from neon-lit Shibuya to serene Asakusa.", img: cityImg },
    { title: "Bullet Train Journey", location: "Tokyo to Osaka, Japan", desc: "Experience the legendary Shinkansen speeding through Japan's stunning countryside.", img: adventureImg },
    { title: "Cherry Blossom Tour", location: "Nationwide, Japan", desc: "Witness Japan's magical sakura season in full bloom across parks and temples.", img: cultureImg },
    { title: "Ski Hokkaido", location: "Niseko, Hokkaido, Japan", desc: "Ski world-famous powder snow in Japan's premier winter resort destination.", img: skiingImg },
  ],
  China: [
    { title: "Great Wall of China", location: "Beijing, China", desc: "Walk along one of the greatest architectural feats in human history.", img: historyImg2 },
    { title: "Forbidden City", location: "Beijing, China", desc: "Explore the vast imperial palace complex at the heart of ancient China.", img: historyImg },
    { title: "Li River Cruise", location: "Guilin, China", desc: "Cruise through dramatic karst mountain scenery along the legendary Li River.", img: cruiseImg },
    { title: "Terracotta Army", location: "Xi'an, China", desc: "Come face to face with thousands of life-sized ancient warrior statues.", img: cultureImg2 },
    { title: "Zhangjiajie Peaks", location: "Hunan, China", desc: "Walk the world's longest glass bridge above towering sandstone pillars.", img: mountainImg2 },
    { title: "Shanghai City Tour", location: "Shanghai, China", desc: "Experience the dazzling skyline and blend of old and new in China's most cosmopolitan city.", img: cityImg2 },
  ],
  Thailand: [
    { title: "Beach Paradise", location: "Phuket & Koh Samui, Thailand", desc: "Relax on stunning tropical beaches with crystal-clear emerald waters.", img: beachImg },
    { title: "Bangkok City Tour", location: "Bangkok, Thailand", desc: "Explore ornate temples, floating markets, and vibrant street food scenes.", img: cityImg },
    { title: "Elephant Sanctuary", location: "Chiang Mai, Thailand", desc: "Spend a day caring for rescued elephants in an ethical jungle sanctuary.", img: safariImg },
    { title: "Island Hopping", location: "Phi Phi Islands, Thailand", desc: "Hop between stunning limestone islands with turquoise lagoons and caves.", img: islandImg1 },
    { title: "Thai Cultural Tour", location: "Chiang Mai, Thailand", desc: "Discover ancient temples, traditional crafts, and authentic Thai cuisine.", img: cultureImg },
    { title: "Jungle Trekking", location: "Northern Thailand", desc: "Trek through lush jungle to remote hill tribe villages and hidden waterfalls.", img: rainforestImg },
  ],
  Maldives: [
    { title: "Overwater Bungalow", location: "North Malé Atoll, Maldives", desc: "Stay in a luxury overwater villa with direct access to the turquoise lagoon.", img: maldivesImg },
    { title: "Snorkeling & Diving", location: "Ari Atoll, Maldives", desc: "Dive with manta rays, whale sharks, and vibrant coral reefs.", img: beachImg },
    { title: "Sunset Cruise", location: "Indian Ocean, Maldives", desc: "Sail into a breathtaking Maldivian sunset on a traditional dhoni boat.", img: cruiseImg },
    { title: "Island Hopping", location: "Maldives Atolls", desc: "Explore local islands, sandbanks, and uninhabited tropical paradises.", img: islandImg2 },
    { title: "Spa & Wellness", location: "Luxury Resorts, Maldives", desc: "Indulge in world-class spa treatments in an overwater pavilion.", img: wellnessImg },
    { title: "Bioluminescent Beach", location: "Vaadhoo Island, Maldives", desc: "Walk on a beach that glows blue at night due to bioluminescent plankton.", img: beachImg2 },
  ],
  Indonesia: [
    { title: "Bali Beach & Culture", location: "Bali, Indonesia", desc: "Experience Bali's unique blend of stunning beaches, rice terraces, and Hindu temples.", img: beachImg2 },
    { title: "Komodo Dragon Trek", location: "Komodo Island, Indonesia", desc: "Come face to face with the world's largest lizard in its natural habitat.", img: adventureImg },
    { title: "Volcano Trekking", location: "Mount Bromo, Indonesia", desc: "Watch the sunrise over an active volcanic crater in a surreal lunar landscape.", img: volcanoImg },
    { title: "Orangutan Sanctuary", location: "Borneo, Indonesia", desc: "Visit rescued orangutans in the lush rainforests of Borneo.", img: rainforestImg },
    { title: "Raja Ampat Diving", location: "West Papua, Indonesia", desc: "Dive in the world's most biodiverse marine waters with pristine coral reefs.", img: islandImg1 },
    { title: "Ubud Cultural Tour", location: "Ubud, Bali, Indonesia", desc: "Explore Bali's cultural heart — art galleries, rice paddies, and sacred temples.", img: cultureImg2 },
  ],
  India: [
    { title: "Taj Mahal Visit", location: "Agra, India", desc: "Marvel at one of the world's most iconic monuments — a symbol of eternal love.", img: historyImg },
    { title: "Rajasthan Desert Safari", location: "Jaisalmer, India", desc: "Ride camels across the golden Thar Desert and stay in a luxury desert camp.", img: desertImg1 },
    { title: "Kerala Backwaters", location: "Kerala, India", desc: "Cruise through tranquil backwaters on a traditional houseboat amid lush greenery.", img: cruiseImg2 },
    { title: "Tiger Safari", location: "Ranthambore NP, India", desc: "Spot Bengal tigers in the wild in one of India's premier national parks.", img: safariImg },
    { title: "Varanasi Spiritual Tour", location: "Varanasi, India", desc: "Witness ancient rituals along the sacred Ganges River at dawn.", img: cultureImg },
    { title: "Himalayan Trek", location: "Himachal Pradesh, India", desc: "Trek through breathtaking Himalayan valleys, meadows, and mountain passes.", img: hikingImg },
  ],
  Vietnam: [
    { title: "Ha Long Bay Cruise", location: "Ha Long Bay, Vietnam", desc: "Sail through thousands of limestone karsts rising from emerald waters.", img: cruiseImg },
    { title: "Hoi An Ancient Town", location: "Hoi An, Vietnam", desc: "Wander through lantern-lit streets of this beautifully preserved trading port.", img: historyImg2 },
    { title: "Mekong Delta Tour", location: "Mekong Delta, Vietnam", desc: "Explore floating markets and lush waterways of the Mekong River Delta.", img: rainforestImg },
    { title: "Sapa Rice Terraces", location: "Sapa, Vietnam", desc: "Trek through stunning terraced rice fields and visit ethnic minority villages.", img: mountainImg },
    { title: "Phong Nha Caves", location: "Quang Binh, Vietnam", desc: "Explore the world's largest cave system with stunning underground rivers.", img: adventureImg2 },
    { title: "Ho Chi Minh City Tour", location: "Ho Chi Minh City, Vietnam", desc: "Discover the vibrant energy, history, and cuisine of Vietnam's largest city.", img: cityImg2 },
  ],
  Nepal: [
    { title: "Everest Base Camp Trek", location: "Khumbu, Nepal", desc: "Trek to the base of the world's highest mountain through Sherpa villages.", img: mountainImg },
    { title: "Annapurna Circuit", location: "Annapurna, Nepal", desc: "Complete one of the world's greatest treks through diverse Himalayan landscapes.", img: hikingImg },
    { title: "Kathmandu Valley Tour", location: "Kathmandu, Nepal", desc: "Explore ancient temples, stupas, and UNESCO World Heritage Sites.", img: historyImg },
    { title: "Jungle Safari", location: "Chitwan NP, Nepal", desc: "Spot rhinos, tigers, and elephants in Nepal's famous national park.", img: safariImg },
    { title: "Paragliding Pokhara", location: "Pokhara, Nepal", desc: "Soar above the Himalayas and Phewa Lake in a breathtaking paragliding flight.", img: adventureImg },
    { title: "White Water Rafting", location: "Trishuli River, Nepal", desc: "Raft through thrilling rapids surrounded by stunning mountain scenery.", img: adventureImg2 },
  ],
  Singapore: [
    { title: "Marina Bay Sands", location: "Marina Bay, Singapore", desc: "Visit the iconic infinity pool and observation deck overlooking the city skyline.", img: cityImg },
    { title: "Gardens by the Bay", location: "Singapore", desc: "Walk among futuristic Supertrees and stunning floral displays in this iconic park.", img: cultureImg },
    { title: "Sentosa Island", location: "Sentosa, Singapore", desc: "Enjoy beaches, theme parks, and luxury resorts on Singapore's resort island.", img: islandImg1 },
    { title: "Singapore Food Tour", location: "Hawker Centres, Singapore", desc: "Sample world-famous Singaporean cuisine from iconic hawker centres.", img: cultureImg2 },
    { title: "Universal Studios", location: "Sentosa, Singapore", desc: "Experience thrilling rides and attractions at Southeast Asia's top theme park.", img: adventureImg },
    { title: "Night Safari", location: "Singapore Zoo", desc: "Explore the world's first nocturnal zoo and encounter animals after dark.", img: safariImg },
  ],
  Malaysia: [
    { title: "Petronas Towers", location: "Kuala Lumpur, Malaysia", desc: "Visit the iconic twin towers and explore Malaysia's vibrant capital city.", img: cityImg2 },
    { title: "Borneo Rainforest", location: "Sabah, Malaysia", desc: "Trek through ancient rainforests and spot proboscis monkeys and pygmy elephants.", img: rainforestImg2 },
    { title: "Langkawi Island", location: "Langkawi, Malaysia", desc: "Relax on stunning beaches and explore mangrove forests on this duty-free island.", img: islandImg2 },
    { title: "Cameron Highlands", location: "Pahang, Malaysia", desc: "Explore lush tea plantations and cool highland forests in this scenic retreat.", img: mountainImg2 },
    { title: "Penang Food Tour", location: "Penang, Malaysia", desc: "Discover Malaysia's food capital with its incredible street food heritage.", img: cultureImg },
    { title: "Diving Sipadan", location: "Sipadan, Malaysia", desc: "Dive one of the world's top dive sites with turtles, sharks, and barracudas.", img: beachImg },
  ],
  "Sri Lanka": [
    { title: "Sigiriya Rock Fortress", location: "Sigiriya, Sri Lanka", desc: "Climb the ancient rock fortress rising 200m above the surrounding jungle.", img: historyImg },
    { title: "Tea Plantation Tour", location: "Nuwara Eliya, Sri Lanka", desc: "Explore lush green tea estates in the cool misty highlands of Sri Lanka.", img: mountainImg },
    { title: "Yala Safari", location: "Yala NP, Sri Lanka", desc: "Spot leopards, elephants, and sloth bears in Sri Lanka's premier national park.", img: safariImg },
    { title: "Beach Relaxation", location: "Mirissa & Unawatuna, Sri Lanka", desc: "Unwind on golden beaches and watch blue whales off the southern coast.", img: beachImg2 },
    { title: "Temple of the Tooth", location: "Kandy, Sri Lanka", desc: "Visit Sri Lanka's most sacred Buddhist temple housing the relic of the Buddha.", img: cultureImg2 },
    { title: "Whale Watching", location: "Mirissa, Sri Lanka", desc: "Spot blue whales and dolphins on a boat trip off Sri Lanka's southern coast.", img: islandImg1 },
  ],
  Philippines: [
    { title: "Palawan Island Hopping", location: "El Nido, Philippines", desc: "Explore stunning limestone cliffs, hidden lagoons, and pristine beaches.", img: islandImg1 },
    { title: "Chocolate Hills", location: "Bohol, Philippines", desc: "Marvel at over 1,200 perfectly cone-shaped hills turning chocolate brown in summer.", img: mountainImg2 },
    { title: "Tubbataha Reef Diving", location: "Sulu Sea, Philippines", desc: "Dive in a UNESCO World Heritage marine sanctuary with incredible biodiversity.", img: beachImg },
    { title: "Mayon Volcano Trek", location: "Albay, Philippines", desc: "Hike around the world's most perfectly shaped active volcano.", img: volcanoImg2 },
    { title: "Boracay Beach", location: "Boracay, Philippines", desc: "Enjoy one of the world's most beautiful white-sand beaches and vibrant nightlife.", img: beachImg2 },
    { title: "Ifugao Rice Terraces", location: "Banaue, Philippines", desc: "Visit the 2,000-year-old rice terraces carved into the mountains by the Ifugao people.", img: hikingImg },
  ],
  "South Korea": [
    { title: "Seoul City Tour", location: "Seoul, South Korea", desc: "Explore ancient palaces, K-pop culture, and world-class cuisine in South Korea's capital.", img: cityImg },
    { title: "Jeju Island", location: "Jeju, South Korea", desc: "Discover volcanic landscapes, waterfalls, and stunning beaches on this island paradise.", img: islandImg2 },
    { title: "DMZ Tour", location: "Korean Demilitarized Zone", desc: "Visit the world's most heavily fortified border and learn about Korea's divided history.", img: historyImg2 },
    { title: "Korean Temple Stay", location: "Gyeongju, South Korea", desc: "Experience traditional Buddhist temple life in South Korea's ancient capital.", img: cultureImg },
    { title: "Ski Pyeongchang", location: "Pyeongchang, South Korea", desc: "Hit the slopes at the 2018 Winter Olympics venue with world-class ski facilities.", img: skiingImg },
    { title: "K-Food Tour", location: "Busan, South Korea", desc: "Taste your way through Korea's second city — famous for seafood and street food.", img: cultureImg2 },
  ],
  Bhutan: [
    { title: "Tiger's Nest Monastery", location: "Paro, Bhutan", desc: "Hike to the iconic cliffside monastery perched 3,000m above the Paro Valley.", img: mountainImg },
    { title: "Bhutan Cultural Tour", location: "Thimphu & Punakha, Bhutan", desc: "Immerse yourself in Bhutan's unique Buddhist culture, dzongs, and festivals.", img: cultureImg },
    { title: "Himalayan Trekking", location: "Snowman Trek, Bhutan", desc: "Trek one of the world's most remote and challenging Himalayan routes.", img: hikingImg },
    { title: "Punakha Dzong", location: "Punakha, Bhutan", desc: "Visit the stunning fortress monastery at the confluence of two rivers.", img: historyImg },
    { title: "Archery Festival", location: "Thimphu, Bhutan", desc: "Watch Bhutan's national sport played during colorful traditional festivals.", img: cultureImg2 },
    { title: "Wellness Retreat", location: "Paro Valley, Bhutan", desc: "Rejuvenate with traditional Bhutanese hot stone baths and meditation retreats.", img: wellnessImg },
  ],
  Dubai: [
    { title: "Burj Khalifa Visit", location: "Dubai, UAE", desc: "Ascend the world's tallest building for breathtaking views of the city and desert.", img: cityImg },
    { title: "Desert Safari", location: "Dubai Desert, UAE", desc: "Dune bash, camel ride, and enjoy a traditional Bedouin dinner under the stars.", img: desertImg2 },
    { title: "Dubai Creek Tour", location: "Old Dubai, UAE", desc: "Explore the historic gold and spice souks and cross the creek on a traditional abra.", img: historyImg2 },
    { title: "Palm Jumeirah", location: "Palm Jumeirah, Dubai", desc: "Visit the iconic man-made island with luxury hotels, beaches, and Atlantis resort.", img: islandImg1 },
    { title: "Luxury Shopping", location: "Dubai Mall, UAE", desc: "Shop at the world's largest mall featuring over 1,200 stores and an indoor ice rink.", img: cityImg2 },
    { title: "Yacht Cruise", location: "Dubai Marina, UAE", desc: "Cruise Dubai's stunning marina skyline on a luxury private yacht.", img: cruiseImg2 },
  ],
};

export default function Asia() {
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
        <img src={heroImg} alt="Asia" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl" data-aos="fade-right">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">The World's Largest Continent</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-3 mb-5">
            Explore <span className="text-[#C5A46D]">Asia</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            From the temples of Kyoto to the beaches of the Maldives — Asia is a tapestry of ancient civilizations, breathtaking landscapes, and vibrant cultures waiting to be discovered.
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
          {[["48", "Countries"], ["15+", "Destinations"], ["4.7B", "People"]].map(([num, label], i) => (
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
