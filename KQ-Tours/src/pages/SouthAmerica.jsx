// src/pages/SouthAmerica.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImg from "../assets/SouthAmerica.jpg";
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
import volcanoImg from "../assets/volcano1.jpg";
import volcanoImg2 from "../assets/volcano2.jpg";
import wineImg from "../assets/wine.jpg";
import wellnessImg from "../assets/wellness.jpg";

const countriesData = [
  { name: "Brazil", img: beachImg },
  { name: "Argentina", img: mountainImg },
  { name: "Peru", img: historyImg },
  { name: "Colombia", img: cultureImg },
  { name: "Chile", img: mountainImg2 },
  { name: "Ecuador", img: volcanoImg },
  { name: "Bolivia", img: desertImg1 },
  { name: "Uruguay", img: beachImg2 },
  { name: "Venezuela", img: adventureImg },
  { name: "Paraguay", img: rainforestImg },
  { name: "Guyana", img: rainforestImg2 },
  { name: "Suriname", img: islandImg1 },
  { name: "Falkland Islands", img: islandImg2 },
  { name: "Galapagos", img: safariImg },
  { name: "Patagonia", img: hikingImg },
];

const experiencesData = {
  Brazil: [
    { title: "Rio de Janeiro", location: "Rio de Janeiro, Brazil", desc: "Visit Christ the Redeemer, Copacabana Beach, and experience the world's greatest carnival.", img: beachImg },
    { title: "Amazon Rainforest", location: "Amazonas, Brazil", desc: "Explore the world's largest rainforest teeming with incredible wildlife and biodiversity.", img: rainforestImg },
    { title: "Iguazu Falls", location: "Paraná, Brazil", desc: "Stand before the world's largest waterfall system — wider than Niagara and Victoria Falls.", img: adventureImg },
    { title: "Salvador Cultural Tour", location: "Salvador, Brazil", desc: "Immerse yourself in Afro-Brazilian culture, music, and stunning colonial architecture.", img: cultureImg },
    { title: "Pantanal Safari", location: "Mato Grosso, Brazil", desc: "Spot jaguars, caimans, and capybaras in the world's largest tropical wetland.", img: safariImg },
    { title: "Fernando de Noronha", location: "Pernambuco, Brazil", desc: "Dive and snorkel in the crystal-clear waters of this stunning volcanic archipelago.", img: islandImg1 },
  ],
  Argentina: [
    { title: "Buenos Aires City Tour", location: "Buenos Aires, Argentina", desc: "Explore the Paris of South America — tango, steak, and stunning architecture.", img: cityImg },
    { title: "Patagonia Trekking", location: "El Chaltén, Argentina", desc: "Trek through dramatic landscapes of jagged peaks, glaciers, and turquoise lakes.", img: hikingImg },
    { title: "Perito Moreno Glacier", location: "Santa Cruz, Argentina", desc: "Walk on one of the world's few advancing glaciers in Los Glaciares National Park.", img: mountainImg },
    { title: "Iguazu Falls", location: "Misiones, Argentina", desc: "Experience the Argentine side of the world's most spectacular waterfall system.", img: adventureImg2 },
    { title: "Mendoza Wine Tour", location: "Mendoza, Argentina", desc: "Taste world-famous Malbec wines in the shadow of the Andes mountains.", img: wineImg },
    { title: "Ushuaia End of the World", location: "Tierra del Fuego, Argentina", desc: "Visit the world's southernmost city and gateway to Antarctica.", img: mountainImg2 },
  ],
  Peru: [
    { title: "Machu Picchu", location: "Cusco, Peru", desc: "Explore the legendary Inca citadel perched high in the Andes mountains.", img: historyImg },
    { title: "Inca Trail Trek", location: "Cusco Region, Peru", desc: "Hike the world's most famous trail through cloud forests to Machu Picchu.", img: hikingImg },
    { title: "Lake Titicaca", location: "Puno, Peru", desc: "Visit the world's highest navigable lake and the floating Uros reed islands.", img: islandImg2 },
    { title: "Amazon Jungle Lodge", location: "Madre de Dios, Peru", desc: "Stay in a jungle lodge and explore the most biodiverse region on Earth.", img: rainforestImg2 },
    { title: "Nazca Lines", location: "Nazca, Peru", desc: "Fly over the mysterious ancient geoglyphs etched into the desert floor.", img: desertImg2 },
    { title: "Cusco City Tour", location: "Cusco, Peru", desc: "Explore the ancient Inca capital with its stunning temples and colonial churches.", img: historyImg2 },
  ],
  Colombia: [
    { title: "Cartagena Old City", location: "Cartagena, Colombia", desc: "Wander through the stunning walled colonial city on the Caribbean coast.", img: historyImg },
    { title: "Coffee Region Tour", location: "Eje Cafetero, Colombia", desc: "Explore lush coffee plantations and charming colorful towns in the Coffee Triangle.", img: cultureImg2 },
    { title: "Medellín City Tour", location: "Medellín, Colombia", desc: "Discover Colombia's most innovative city with its cable cars and vibrant culture.", img: cityImg2 },
    { title: "Tayrona National Park", location: "Magdalena, Colombia", desc: "Hike through jungle to stunning beaches in this breathtaking coastal park.", img: beachImg2 },
    { title: "Amazon River Tour", location: "Leticia, Colombia", desc: "Explore the Colombian Amazon and spot pink river dolphins and exotic wildlife.", img: rainforestImg },
    { title: "Bogotá City Tour", location: "Bogotá, Colombia", desc: "Explore the vibrant capital with its world-class museums and Gold Museum.", img: cityImg },
  ],
  Chile: [
    { title: "Torres del Paine", location: "Patagonia, Chile", desc: "Trek through one of the world's most spectacular national parks with iconic granite towers.", img: mountainImg2 },
    { title: "Atacama Desert", location: "Atacama, Chile", desc: "Explore the world's driest desert with its geysers, salt flats, and stargazing.", img: desertImg1 },
    { title: "Easter Island", location: "Rapa Nui, Chile", desc: "Discover the mysterious moai statues on one of the world's most remote islands.", img: historyImg2 },
    { title: "Valparaíso City Tour", location: "Valparaíso, Chile", desc: "Explore the colorful hillside city with its street art and bohemian culture.", img: cultureImg },
    { title: "Chilean Wine Tour", location: "Colchagua Valley, Chile", desc: "Taste world-class Carménère wines in Chile's premier wine region.", img: wineImg },
    { title: "Ski Valle Nevado", location: "Santiago, Chile", desc: "Ski world-class slopes in the Andes just 60km from Santiago.", img: mountainImg },
  ],
  Ecuador: [
    { title: "Galapagos Islands", location: "Galapagos, Ecuador", desc: "Encounter unique wildlife — giant tortoises, marine iguanas, and blue-footed boobies.", img: safariImg },
    { title: "Cotopaxi Volcano Trek", location: "Cotopaxi, Ecuador", desc: "Climb one of the world's highest active volcanoes rising to 5,897m.", img: volcanoImg },
    { title: "Amazon Jungle Tour", location: "Napo, Ecuador", desc: "Explore the Ecuadorian Amazon and stay in a remote jungle lodge.", img: rainforestImg },
    { title: "Quito Old Town", location: "Quito, Ecuador", desc: "Explore the best-preserved colonial city centre in Latin America.", img: historyImg },
    { title: "Middle of the World", location: "Mitad del Mundo, Ecuador", desc: "Stand on the equator line at the monument marking the centre of the Earth.", img: adventureImg },
    { title: "Quilotoa Crater Lake", location: "Cotopaxi Province, Ecuador", desc: "Hike around a stunning turquoise volcanic crater lake in the Andes.", img: volcanoImg2 },
  ],
  Bolivia: [
    { title: "Salar de Uyuni", location: "Potosí, Bolivia", desc: "Walk across the world's largest salt flat — a surreal mirror-like landscape.", img: desertImg2 },
    { title: "Lake Titicaca", location: "La Paz, Bolivia", desc: "Visit the world's highest navigable lake shared with Peru.", img: islandImg1 },
    { title: "La Paz City Tour", location: "La Paz, Bolivia", desc: "Explore the world's highest capital city with its cable cars and witch markets.", img: cityImg2 },
    { title: "Death Road Cycling", location: "Yungas, Bolivia", desc: "Cycle down the world's most dangerous road through stunning mountain scenery.", img: adventureImg2 },
    { title: "Amazon Basin Tour", location: "Beni, Bolivia", desc: "Explore Bolivia's Amazon lowlands and spot pink river dolphins.", img: rainforestImg2 },
    { title: "Tiwanaku Ruins", location: "La Paz, Bolivia", desc: "Visit the ancient pre-Columbian ruins of the Tiwanaku civilization.", img: historyImg2 },
  ],
  Uruguay: [
    { title: "Montevideo City Tour", location: "Montevideo, Uruguay", desc: "Explore South America's most livable city with its beaches and colonial old town.", img: cityImg },
    { title: "Punta del Este Beach", location: "Punta del Este, Uruguay", desc: "Relax at South America's most glamorous beach resort destination.", img: beachImg },
    { title: "Colonia del Sacramento", location: "Colonia, Uruguay", desc: "Wander through the charming UNESCO colonial town on the Río de la Plata.", img: historyImg },
    { title: "Uruguayan Wine Tour", location: "Canelones, Uruguay", desc: "Taste world-class Tannat wines in Uruguay's premier wine region.", img: wineImg },
    { title: "Cabo Polonio", location: "Rocha, Uruguay", desc: "Visit a remote off-grid village on a stunning peninsula with sea lions.", img: islandImg2 },
    { title: "Gaucho Ranch Stay", location: "Tacuarembó, Uruguay", desc: "Experience traditional gaucho culture on an authentic Uruguayan estancia.", img: cultureImg2 },
  ],
  Venezuela: [
    { title: "Angel Falls", location: "Canaima NP, Venezuela", desc: "Witness the world's highest uninterrupted waterfall dropping 979m.", img: adventureImg },
    { title: "Los Roques Archipelago", location: "Los Roques, Venezuela", desc: "Explore a stunning Caribbean archipelago with pristine beaches and coral reefs.", img: islandImg1 },
    { title: "Canaima Lagoon", location: "Canaima, Venezuela", desc: "Explore the stunning pink-sand lagoon surrounded by tepui table mountains.", img: beachImg2 },
    { title: "Tepui Trekking", location: "Gran Sabana, Venezuela", desc: "Trek to the summit of ancient table-top mountains rising above the clouds.", img: mountainImg },
    { title: "Morrocoy National Park", location: "Falcón, Venezuela", desc: "Snorkel and relax on stunning Caribbean islands in this beautiful marine park.", img: beachImg },
    { title: "Mérida Adventure", location: "Mérida, Venezuela", desc: "Ride the world's highest cable car and explore the Venezuelan Andes.", img: adventureImg2 },
  ],
  Paraguay: [
    { title: "Jesuit Missions", location: "Itapúa, Paraguay", desc: "Explore the UNESCO World Heritage Jesuit ruins in the Paraguayan jungle.", img: historyImg },
    { title: "Asunción City Tour", location: "Asunción, Paraguay", desc: "Discover South America's oldest capital with its colonial architecture.", img: cityImg2 },
    { title: "Pantanal Wildlife", location: "Alto Paraguay", desc: "Spot jaguars, giant anteaters, and capybaras in the Paraguayan Pantanal.", img: safariImg },
    { title: "Iguazu Falls Day Trip", location: "Alto Paraná, Paraguay", desc: "Visit the stunning Iguazu Falls from the Paraguayan side.", img: adventureImg },
    { title: "Chaco Wilderness", location: "Gran Chaco, Paraguay", desc: "Explore one of South America's last great wilderness areas.", img: desertImg1 },
    { title: "Paraguayan Culture Tour", location: "Luque, Paraguay", desc: "Experience traditional Paraguayan music, crafts, and cuisine.", img: cultureImg },
  ],
  Guyana: [
    { title: "Kaieteur Falls", location: "Potaro-Siparuni, Guyana", desc: "Visit one of the world's most powerful waterfalls in pristine jungle.", img: adventureImg2 },
    { title: "Amazon Rainforest", location: "Rupununi, Guyana", desc: "Explore Guyana's vast untouched rainforest with incredible biodiversity.", img: rainforestImg },
    { title: "Iwokrama Forest", location: "Iwokrama, Guyana", desc: "Trek through one of the world's last pristine tropical rainforests.", img: rainforestImg2 },
    { title: "Georgetown City Tour", location: "Georgetown, Guyana", desc: "Explore the wooden colonial architecture of South America's only English-speaking capital.", img: historyImg2 },
    { title: "Rupununi Savannah", location: "Rupununi, Guyana", desc: "Spot giant river otters, arapaima fish, and jaguars in the vast savannah.", img: safariImg },
    { title: "Shell Beach", location: "Barima-Waini, Guyana", desc: "Watch giant leatherback turtles nest on this remote Caribbean beach.", img: beachImg2 },
  ],
  Suriname: [
    { title: "Paramaribo City Tour", location: "Paramaribo, Suriname", desc: "Explore the UNESCO-listed wooden colonial city centre of Suriname's capital.", img: historyImg },
    { title: "Central Suriname Reserve", location: "Sipaliwini, Suriname", desc: "Trek through one of the world's largest protected rainforests.", img: rainforestImg },
    { title: "Maroon Village Tour", location: "Upper Suriname River", desc: "Visit traditional Maroon communities descended from escaped African slaves.", img: cultureImg2 },
    { title: "Brownsberg Nature Park", location: "Brokopondo, Suriname", desc: "Hike through jungle to stunning waterfalls and a vast reservoir.", img: adventureImg },
    { title: "Galibi Turtle Beach", location: "Marowijne, Suriname", desc: "Watch giant sea turtles nest on Suriname's remote Atlantic coast.", img: beachImg },
    { title: "River Safari", location: "Coppename River, Suriname", desc: "Cruise through pristine jungle waterways spotting exotic birds and wildlife.", img: cruiseImg },
  ],
  "Falkland Islands": [
    { title: "Penguin Colony", location: "Stanley, Falkland Islands", desc: "Walk among thousands of king and rockhopper penguins on stunning beaches.", img: safariImg },
    { title: "Wildlife Safari", location: "West Falkland", desc: "Spot elephant seals, sea lions, and albatrosses in this remote wilderness.", img: islandImg2 },
    { title: "Stanley Town Tour", location: "Stanley, Falkland Islands", desc: "Explore the remote capital with its colourful houses and historic shipwrecks.", img: historyImg2 },
    { title: "Sea Lion Island", location: "Sea Lion Island, Falklands", desc: "Watch orcas hunt sea lions from the beach in a dramatic natural spectacle.", img: adventureImg2 },
    { title: "Fishing & Fly Fishing", location: "Falkland Islands", desc: "Fish for sea trout and mullet in the pristine rivers and bays.", img: adventureImg },
    { title: "Battlefield Tour", location: "Mount Longdon, Falklands", desc: "Visit the historic battlefields of the 1982 Falklands War.", img: historyImg },
  ],
  Galapagos: [
    { title: "Giant Tortoise Encounter", location: "Santa Cruz, Galapagos", desc: "Walk among the iconic giant tortoises that inspired Darwin's theory of evolution.", img: safariImg },
    { title: "Marine Iguana Watching", location: "Fernandina, Galapagos", desc: "Observe the world's only marine iguanas swimming in the Pacific Ocean.", img: islandImg1 },
    { title: "Snorkeling with Sea Lions", location: "Española, Galapagos", desc: "Swim with playful sea lions and colourful fish in crystal-clear waters.", img: beachImg },
    { title: "Blue-footed Booby Tour", location: "North Seymour, Galapagos", desc: "Watch the famous blue-footed boobies perform their courtship dance.", img: adventureImg },
    { title: "Volcano Trekking", location: "Isabela Island, Galapagos", desc: "Hike to the rim of Sierra Negra — one of the world's largest volcanic craters.", img: volcanoImg },
    { title: "Galapagos Cruise", location: "Galapagos Islands", desc: "Sail between islands on a luxury expedition cruise with expert naturalist guides.", img: cruiseImg2 },
  ],
  Patagonia: [
    { title: "Torres del Paine Trek", location: "Chilean Patagonia", desc: "Complete the legendary W Trek through one of the world's most dramatic landscapes.", img: hikingImg },
    { title: "Perito Moreno Glacier", location: "Argentine Patagonia", desc: "Watch massive chunks of ice calve from this spectacular advancing glacier.", img: mountainImg },
    { title: "Fitz Roy Trek", location: "El Chaltén, Argentina", desc: "Hike to the base of the iconic jagged Fitz Roy massif in Los Glaciares NP.", img: mountainImg2 },
    { title: "Whale Watching", location: "Valdés Peninsula, Argentina", desc: "Watch southern right whales and orcas in their natural Patagonian habitat.", img: cruiseImg },
    { title: "Kayaking Fjords", location: "Magallanes, Chile", desc: "Kayak through stunning Patagonian fjords surrounded by glaciers and mountains.", img: adventureImg2 },
    { title: "Punta Arenas Tour", location: "Punta Arenas, Chile", desc: "Explore the gateway to Patagonia and Antarctica at the tip of South America.", img: cityImg2 },
  ],
};

export default function SouthAmerica() {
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
        <img src={heroImg} alt="South America" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl" data-aos="fade-right">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">A Continent of Wonders</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-3 mb-5">
            Explore <span className="text-[#C5A46D]">South America</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            From the Amazon rainforest to Machu Picchu, Patagonia's glaciers to Rio's carnival — South America is a continent of breathtaking landscapes and vibrant cultures.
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
          {[["12", "Countries"], ["15+", "Destinations"], ["430M", "People"]].map(([num, label], i) => (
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
