// src/pages/Destinations.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// Continent Images
import africaImg from "../assets/Africa.jpg";
import europeImg from "../assets/Europe.jpg";
import asiaImg from "../assets/Asia.jpg";
import northAmericaImg from "../assets/NorthAmerica.png";
import southAmericaImg from "../assets/SouthAmerica.jpg";
import australiaImg from "../assets/Australia.jpg";
import antarcticaImg from "../assets/Antarctica.jpg";

// Activity Images (all unique for demonstration)
import safariImg1 from "../assets/safari1.jpg";
import safariImg2 from "../assets/safari2.jpg";
import beachImg1 from "../assets/beach.jpg";
import beachImg2 from "../assets/beach2.jpg";
import mountainImg1 from "../assets/mountain.jpg";
import mountainImg2 from "../assets/mountain2.jpg";
import cityImg1 from "../assets/city1.jpg";
import cityImg2 from "../assets/city.jpg";
import cruiseImg1 from "../assets/cruise1.jpg";
import cruiseImg2 from "../assets/cruise2.jpg";
import culturalImg1 from "../assets/culture.jpg";
import culturalImg2 from "../assets/culture2.jpg";
import adventureImg1 from "../assets/adventure.jpg";
import adventureImg2 from "../assets/adventure2.jpg";
import volcanoImg1 from "../assets/volcano1.jpg";
import volcanoImg2 from "../assets/volcano2.jpg";
import rainforestImg1 from "../assets/rainforest1.jpg";
import rainforestImg2 from "../assets/rainforest2.jpg";
import desertImg1 from "../assets/desert1.jpg";
import desertImg2 from "../assets/desert2.jpg";
import historicImg1 from "../assets/history1.jpg";
import historicImg2 from "../assets/history2.jpg";
import islandImg1 from "../assets/island1.jpg";
import islandImg2 from "../assets/island2.jpg";

// Continent data
const continentsData = [
  { name: "Africa", img: africaImg },
  { name: "Europe", img: europeImg },
  { name: "Asia", img: asiaImg },
  { name: "North America", img: northAmericaImg },
  { name: "South America", img: southAmericaImg },
  { name: "Australia", img: australiaImg },
  { name: "Antarctica", img: antarcticaImg },
];

// Activities for each continent
const activitiesData = {
  Africa: [
    { title: "Safari Adventure", location: "Maasai Mara, Serengeti", img: safariImg1, accommodation: "Luxury Safari Lodges" },
    { title: "Beach Relaxation", location: "Zanzibar, Seychelles, Mauritius", img: beachImg1, accommodation: "5-Star Resorts" },
    { title: "Mountain Hiking", location: "Kilimanjaro, Atlas Mountains", img: mountainImg1, accommodation: "Eco Lodges" },
    { title: "Cultural Tours", location: "Marrakech, Cairo, Lalibela", img: culturalImg1, accommodation: "Boutique Hotels" },
    { title: "Desert Safari", location: "Sahara, Namib Desert", img: desertImg1, accommodation: "Luxury Desert Camps" },
    { title: "City Exploration", location: "Cape Town, Nairobi, Lagos", img: cityImg1, accommodation: "Modern Hotels" },
    { title: "Wildlife Photography", location: "Kruger, Okavango Delta", img: safariImg2, accommodation: "Safari Lodges" },
    { title: "River Cruises", location: "Nile, Zambezi", img: cruiseImg1, accommodation: "River Cruise Ships" },
    { title: "Adventure Sports", location: "Victoria Falls, Atlas Mountains", img: adventureImg1, accommodation: "Adventure Camps" },
    { title: "Island Hopping", location: "Seychelles, Comoros", img: islandImg1, accommodation: "Beach Resorts" },
    { title: "Historical Tours", location: "Giza, Timbuktu", img: historicImg1, accommodation: "Boutique Hotels" },
    { title: "Volcano Trekking", location: "Nyiragongo, Ol Doinyo Lengai", img: volcanoImg2, accommodation: "Eco Lodges" },
  ],
  Europe: [
    { title: "City Escapes", location: "Paris, Rome, London", img: cityImg2, accommodation: "Luxury Hotels" },
    { title: "Beach Getaways", location: "Amalfi Coast, Ibiza, Nice", img: beachImg2, accommodation: "Seaside Resorts" },
    { title: "Mountain Retreats", location: "Swiss Alps, Pyrenees", img: mountainImg2, accommodation: "Chalets & Lodges" },
    { title: "Cultural Journeys", location: "Athens, Vienna, Prague", img: culturalImg2, accommodation: "Historic Hotels" },
    { title: "River Cruises", location: "Danube, Rhine", img: cruiseImg2, accommodation: "River Cruise Ships" },
    { title: "Adventure Sports", location: "Alps, Dolomites", img: adventureImg2, accommodation: "Adventure Lodges" },
    { title: "Wine Tours", location: "Bordeaux, Tuscany", img: culturalImg1, accommodation: "Vineyard Estates" },
    { title: "Historical Tours", location: "Berlin, Florence", img: historicImg1, accommodation: "Boutique Hotels" },
    { title: "Island Hopping", location: "Greek Islands, Corsica", img: islandImg2, accommodation: "Beach Resorts" },
    { title: "Luxury Shopping", location: "Milan, Paris", img: cityImg1, accommodation: "5-Star Hotels" },
    { title: "Winter Skiing", location: "Swiss Alps, Austria", img: mountainImg1, accommodation: "Ski Lodges" },
    { title: "Festivals & Events", location: "Munich, Venice, Edinburgh", img: culturalImg2, accommodation: "City Hotels" },
  ],
  Asia: [
    { title: "Beach Paradise", location: "Maldives, Phuket", img: beachImg1, accommodation: "Luxury Resorts" },
    { title: "Cultural Heritage", location: "Kyoto, Angkor Wat, Beijing", img: culturalImg1, accommodation: "Traditional Hotels" },
    { title: "City Adventures", location: "Tokyo, Singapore, Dubai", img: cityImg1, accommodation: "Modern Hotels" },
    { title: "Mountain Trekking", location: "Himalayas, Mount Fuji", img: mountainImg1, accommodation: "Mountain Lodges" },
    { title: "Island Hopping", location: "Bali, Langkawi", img: islandImg1, accommodation: "Beach Resorts" },
    { title: "Desert Safari", location: "Gobi Desert, Arabian Desert", img: desertImg1, accommodation: "Luxury Desert Camps" },
    { title: "Adventure Sports", location: "Nepal, Bhutan", img: adventureImg1, accommodation: "Adventure Lodges" },
    { title: "Cruise Journeys", location: "Singapore, Thailand", img: cruiseImg1, accommodation: "Luxury Cruise Ships" },
    { title: "Volcano Treks", location: "Indonesia, Japan", img: volcanoImg1, accommodation: "Eco Lodges" },
    { title: "Rainforest Tours", location: "Borneo, Sumatra", img: rainforestImg2, accommodation: "Eco Lodges" },
    { title: "Cultural Festivals", location: "India, Thailand", img: culturalImg2, accommodation: "Boutique Hotels" },
    { title: "Historical Tours", location: "China, Cambodia", img: historicImg1, accommodation: "Boutique Hotels" },
  ],
  "North America": [
    { title: "City Exploration", location: "New York, Los Angeles, Toronto", img: cityImg1, accommodation: "Luxury Hotels" },
    { title: "Beach Getaways", location: "Miami, Cancun, Hawaii", img: beachImg1, accommodation: "Resorts" },
    { title: "Mountain Retreats", location: "Rockies, Alaska", img: mountainImg1, accommodation: "Mountain Lodges" },
    { title: "Adventure Sports", location: "Colorado, Canada", img: adventureImg1, accommodation: "Adventure Lodges" },
    { title: "Cultural Tours", location: "Mexico City, Montreal", img: culturalImg1, accommodation: "Boutique Hotels" },
    { title: "Cruise Journeys", location: "Alaska, Caribbean", img: cruiseImg1, accommodation: "Luxury Cruise Ships" },
    { title: "Island Hopping", location: "Bahamas, Florida Keys", img: islandImg1, accommodation: "Beach Resorts" },
    { title: "Historical Tours", location: "Boston, Quebec", img: historicImg1, accommodation: "City Hotels" },
    { title: "Winter Skiing", location: "Whistler, Aspen", img: mountainImg2, accommodation: "Ski Lodges" },
    { title: "National Parks", location: "Yellowstone, Yosemite", img: adventureImg2, accommodation: "Lodges" },
    { title: "Desert Tours", location: "Arizona, Nevada", img: desertImg1, accommodation: "Desert Camps" },
    { title: "Luxury Shopping", location: "New York, Los Angeles", img: cityImg2, accommodation: "5-Star Hotels" },
  ],
  "South America": [
    { title: "Rainforest Adventures", location: "Amazon Basin", img: rainforestImg1, accommodation: "Jungle Lodges" },
    { title: "Beach Paradise", location: "Rio de Janeiro, Cartagena", img: beachImg1, accommodation: "Beach Resorts" },
    { title: "Mountain Hiking", location: "Andes, Patagonia", img: mountainImg1, accommodation: "Mountain Lodges" },
    { title: "Cultural Tours", location: "Cusco, Quito", img: culturalImg1, accommodation: "Historic Hotels" },
    { title: "Island Hopping", location: "Galapagos, Fernando de Noronha", img: islandImg1, accommodation: "Island Resorts" },
    { title: "City Escapes", location: "Buenos Aires, Sao Paulo", img: cityImg1, accommodation: "Luxury Hotels" },
    { title: "Adventure Sports", location: "Patagonia, Atacama", img: adventureImg1, accommodation: "Adventure Lodges" },
    { title: "Volcano Treks", location: "Cotopaxi, Villarica", img: volcanoImg1, accommodation: "Eco Lodges" },
    { title: "River Cruises", location: "Amazon, Paraná", img: cruiseImg1, accommodation: "Luxury Cruise Ships" },
    { title: "Historical Tours", location: "Lima, Salvador", img: historicImg1, accommodation: "Boutique Hotels" },
    { title: "Desert Expeditions", location: "Atacama, Sechura", img: desertImg2, accommodation: "Desert Camps" },
    { title: "Wildlife Photography", location: "Pantanal, Galapagos", img: safariImg1, accommodation: "Eco Lodges" },
  ],
  Australia: [
    { title: "Great Barrier Reef", location: "Queensland", img: beachImg1, accommodation: "Beach Resorts" },
    { title: "Outback Adventure", location: "Northern Territory", img: desertImg1, accommodation: "Desert Lodges" },
    { title: "City Exploration", location: "Sydney, Melbourne", img: cityImg1, accommodation: "Luxury Hotels" },
    { title: "Mountain Trekking", location: "Blue Mountains", img: mountainImg1, accommodation: "Mountain Lodges" },
    { title: "Island Hopping", location: "Whitsundays", img: islandImg1, accommodation: "Beach Resorts" },
    { title: "Cultural Tours", location: "Aboriginal Lands", img: culturalImg1, accommodation: "Boutique Hotels" },
    { title: "Rainforest Hikes", location: "Daintree, Lamington", img: rainforestImg1, accommodation: "Eco Lodges" },
    { title: "Adventure Sports", location: "Gold Coast, Victoria", img: adventureImg1, accommodation: "Adventure Lodges" },
    { title: "Wine Tours", location: "Barossa Valley", img: culturalImg2, accommodation: "Vineyard Estates" },
    { title: "Cruise Journeys", location: "Tasmania, Sydney", img: cruiseImg1, accommodation: "Luxury Cruise Ships" },
    { title: "Beach Relaxation", location: "Byron Bay, Bondi", img: beachImg2, accommodation: "Resorts" },
    { title: "Historical Sites", location: "Port Arthur, Fremantle", img: historicImg2, accommodation: "Boutique Hotels" },
  ],
  Antarctica: [
    { title: "Penguin Watching", location: "South Shetland Islands", img: safariImg1, accommodation: "Expedition Ships" },
    { title: "Glacier Trekking", location: "Antarctic Peninsula", img: mountainImg1, accommodation: "Ice Lodges" },
    { title: "Cruise Journeys", location: "Drake Passage", img: cruiseImg1, accommodation: "Luxury Cruise Ships" },
    { title: "Wildlife Tours", location: "Ross Sea", img: safariImg2, accommodation: "Expedition Ships" },
    { title: "Ice Climbing", location: "Mount Erebus", img: mountainImg2, accommodation: "Adventure Camps" },
    { title: "Historical Tours", location: "Deception Island", img: historicImg1, accommodation: "Boutique Ships" },
    { title: "Photography Expeditions", location: "South Georgia", img: adventureImg1, accommodation: "Expedition Ships" },
    { title: "Kayaking", location: "Antarctic Coast", img: adventureImg2, accommodation: "Expedition Ships" },
    { title: "Snowshoeing", location: "Antarctic Peninsula", img: mountainImg1, accommodation: "Adventure Camps" },
    { title: "Ice Caving", location: "Pine Island Glacier", img: volcanoImg1, accommodation: "Adventure Lodges" },
    { title: "Seal Watching", location: "Weddell Sea", img: safariImg1, accommodation: "Expedition Ships" },
    { title: "Luxury Cruises", location: "Antarctic Circle", img: cruiseImg2, accommodation: "Luxury Cruise Ships" },
  ],
};

export default function Destinations() {
  const [selectedContinent, setSelectedContinent] = useState(null);
  const activitiesRef = React.useRef(null);

  React.useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleContinentClick = (name) => {
    setSelectedContinent(name);
    setTimeout(() => {
      activitiesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="py-16 px-6 md:px-20 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#C5A46D] mb-6">
          Explore Our Destinations
        </h1>
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          Click a continent to see the full range of experiences, activities, and accommodations we offer.
        </p>
      </section>

      {/* CONTINENTS */}
      <section className="px-6 md:px-20 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {continentsData.map((continent, idx) => (
          <div
            key={idx}
            onClick={() => handleContinentClick(continent.name)}
            className={`relative cursor-pointer rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition transform duration-300 ${
              selectedContinent === continent.name ? "ring-4 ring-[#C5A46D]" : ""
            }`}
            data-aos="fade-up"
          >
            <img
              src={continent.img}
              alt={continent.name}
              className="w-full h-56 object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <h3 className="text-2xl font-bold text-[#C5A46D] drop-shadow-lg">{continent.name}</h3>
            </div>
          </div>
        ))}
      </section>

      {/* ACTIVITIES */}
      {selectedContinent && activitiesData[selectedContinent] && (
        <section ref={activitiesRef} className="px-6 md:px-20 py-16">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-[#C5A46D]">
              Experiences in {selectedContinent}
            </h2>
            <button
              onClick={() => setSelectedContinent(null)}
              className="text-sm border border-[#C5A46D] text-[#C5A46D] px-4 py-2 rounded-lg hover:bg-[#C5A46D] hover:text-black transition"
            >
              ✕ Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {activitiesData[selectedContinent].map((activity, idx) => (
              <div
                key={idx}
                className="bg-[#111] rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition duration-300"
                data-aos={idx % 2 === 0 ? "fade-right" : "fade-left"}
              >
                <img
                  src={activity.img}
                  alt={activity.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-[#C5A46D] mb-2">{activity.title}</h3>
                  <p className="text-gray-400 mb-2">{activity.location}</p>
                  <p className="text-gray-500 mb-4">Accommodation: {activity.accommodation}</p>
                  <Link
                    to="/get-quotation"
                    className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition"
                  >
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



