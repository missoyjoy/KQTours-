// src/pages/Europe.jsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import heroImg from "../assets/Europe.jpg";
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
import wineImg from "../assets/wine.jpg";
import islandImg1 from "../assets/island1.jpg";
import islandImg2 from "../assets/island2.jpg";
import hotelImg from "../assets/hotel1.jpg";
import wellnessImg from "../assets/wellness.jpg";

const countriesData = [
  { name: "France", img: cultureImg },
  { name: "Italy", img: historyImg },
  { name: "Spain", img: beachImg },
  { name: "Greece", img: islandImg1 },
  { name: "Switzerland", img: mountainImg },
  { name: "United Kingdom", img: cityImg },
  { name: "Germany", img: historyImg2 },
  { name: "Portugal", img: beachImg2 },
  { name: "Netherlands", img: cultureImg2 },
  { name: "Austria", img: mountainImg2 },
  { name: "Croatia", img: islandImg2 },
  { name: "Norway", img: adventureImg },
  { name: "Iceland", img: adventureImg2 },
  { name: "Czech Republic", img: cityImg2 },
  { name: "Scotland", img: hikingImg },
];

const experiencesData = {
  France: [
    { title: "Eiffel Tower & Paris", location: "Paris, France", desc: "Explore the City of Light — the Eiffel Tower, Louvre, and charming Montmartre.", img: cityImg },
    { title: "French Riviera", location: "Nice & Cannes, France", desc: "Relax on glamorous beaches along the stunning Mediterranean coastline.", img: beachImg },
    { title: "Loire Valley Châteaux", location: "Loire Valley, France", desc: "Tour magnificent Renaissance castles surrounded by vineyards and gardens.", img: historyImg },
    { title: "Bordeaux Wine Tour", location: "Bordeaux, France", desc: "Taste world-renowned wines in the heart of France's most famous wine region.", img: wineImg },
    { title: "Mont Blanc Trek", location: "Chamonix, France", desc: "Hike around Western Europe's highest peak with breathtaking alpine scenery.", img: mountainImg },
    { title: "Provence Lavender Fields", location: "Provence, France", desc: "Wander through stunning purple lavender fields in the French countryside.", img: cultureImg },
  ],
  Italy: [
    { title: "Colosseum & Rome", location: "Rome, Italy", desc: "Walk through the Eternal City — the Colosseum, Vatican, and Trevi Fountain.", img: historyImg },
    { title: "Venice Gondola Cruise", location: "Venice, Italy", desc: "Glide through Venice's iconic canals on a romantic gondola ride.", img: cruiseImg },
    { title: "Amalfi Coast Drive", location: "Amalfi Coast, Italy", desc: "Drive one of the world's most scenic coastal roads with stunning sea views.", img: beachImg2 },
    { title: "Tuscany Wine & Food", location: "Tuscany, Italy", desc: "Explore rolling hills, medieval towns, and world-class Chianti wines.", img: wineImg },
    { title: "Cinque Terre Hike", location: "Cinque Terre, Italy", desc: "Hike between five colorful clifftop villages along the Italian Riviera.", img: hikingImg },
    { title: "Florence Art Tour", location: "Florence, Italy", desc: "Discover Renaissance masterpieces at the Uffizi Gallery and Michelangelo's David.", img: cultureImg2 },
  ],
  Spain: [
    { title: "Barcelona City Tour", location: "Barcelona, Spain", desc: "Explore Gaudí's masterpieces, Las Ramblas, and the Gothic Quarter.", img: cityImg2 },
    { title: "Ibiza Beach & Nightlife", location: "Ibiza, Spain", desc: "Enjoy stunning beaches by day and world-famous nightlife after dark.", img: beachImg },
    { title: "Alhambra Palace", location: "Granada, Spain", desc: "Visit the stunning Moorish palace and fortress complex overlooking Granada.", img: historyImg2 },
    { title: "Camino de Santiago", location: "Northern Spain", desc: "Walk the legendary pilgrimage route through stunning Spanish landscapes.", img: hikingImg },
    { title: "Flamenco & Culture", location: "Seville, Spain", desc: "Experience passionate flamenco dancing in the birthplace of this iconic art form.", img: cultureImg },
    { title: "Canary Islands", location: "Tenerife & Gran Canaria, Spain", desc: "Enjoy year-round sunshine, volcanic landscapes, and beautiful beaches.", img: islandImg1 },
  ],
  Greece: [
    { title: "Santorini Sunset", location: "Santorini, Greece", desc: "Watch the world's most famous sunset from the iconic blue-domed village of Oia.", img: islandImg1 },
    { title: "Athens Acropolis", location: "Athens, Greece", desc: "Climb to the Parthenon and explore the cradle of Western civilization.", img: historyImg },
    { title: "Greek Island Hopping", location: "Mykonos, Crete & Rhodes", desc: "Hop between stunning islands with whitewashed villages and turquoise waters.", img: islandImg2 },
    { title: "Meteora Monasteries", location: "Meteora, Greece", desc: "Visit ancient monasteries perched dramatically atop towering rock pillars.", img: historyImg2 },
    { title: "Crete Beach & Culture", location: "Crete, Greece", desc: "Explore Greece's largest island with stunning beaches and Minoan ruins.", img: beachImg2 },
    { title: "Sailing the Aegean", location: "Aegean Sea, Greece", desc: "Sail between Greek islands on a luxury yacht through crystal-clear waters.", img: cruiseImg2 },
  ],
  Switzerland: [
    { title: "Swiss Alps Skiing", location: "Zermatt & Verbier, Switzerland", desc: "Ski world-class slopes with the iconic Matterhorn as your backdrop.", img: skiingImg },
    { title: "Jungfrau Trek", location: "Jungfrau Region, Switzerland", desc: "Hike through stunning alpine meadows to the Top of Europe at 3,454m.", img: mountainImg },
    { title: "Lake Geneva Cruise", location: "Lake Geneva, Switzerland", desc: "Cruise the stunning lake surrounded by vineyards, Alps, and elegant towns.", img: cruiseImg },
    { title: "Lucerne City Tour", location: "Lucerne, Switzerland", desc: "Explore the perfectly preserved medieval old town on the shores of Lake Lucerne.", img: cityImg },
    { title: "Interlaken Adventure", location: "Interlaken, Switzerland", desc: "Paraglide, skydive, and bungee jump in Europe's adventure capital.", img: adventureImg },
    { title: "Swiss Chocolate & Cheese", location: "Gruyères, Switzerland", desc: "Tour chocolate factories and cheese dairies in the Swiss countryside.", img: cultureImg2 },
  ],
  "United Kingdom": [
    { title: "London City Tour", location: "London, UK", desc: "Explore Big Ben, Buckingham Palace, the Tower of London, and world-class museums.", img: cityImg },
    { title: "Scottish Highlands", location: "Highlands, Scotland", desc: "Drive through dramatic highland scenery, lochs, and ancient castles.", img: mountainImg2 },
    { title: "Stonehenge & Bath", location: "Wiltshire & Somerset, UK", desc: "Visit the mysterious prehistoric monument and Roman baths in elegant Bath.", img: historyImg },
    { title: "Lake District Hiking", location: "Cumbria, England", desc: "Hike through England's most beautiful national park of lakes and fells.", img: hikingImg },
    { title: "Edinburgh Castle", location: "Edinburgh, Scotland", desc: "Explore the iconic castle dominating Edinburgh's skyline and the Royal Mile.", img: historyImg2 },
    { title: "Cotswolds Village Tour", location: "Cotswolds, England", desc: "Wander through quintessentially English honey-stone villages and countryside.", img: cultureImg },
  ],
  Germany: [
    { title: "Neuschwanstein Castle", location: "Bavaria, Germany", desc: "Visit the fairy-tale castle that inspired Disney's Sleeping Beauty castle.", img: historyImg2 },
    { title: "Berlin City Tour", location: "Berlin, Germany", desc: "Explore the Brandenburg Gate, Berlin Wall, and world-class museums.", img: cityImg2 },
    { title: "Oktoberfest Munich", location: "Munich, Germany", desc: "Experience the world's largest beer festival with traditional Bavarian culture.", img: cultureImg },
    { title: "Rhine Valley Cruise", location: "Rhine Valley, Germany", desc: "Cruise past medieval castles and vineyards along the legendary Rhine River.", img: cruiseImg },
    { title: "Black Forest Hike", location: "Baden-Württemberg, Germany", desc: "Hike through dense forests, waterfalls, and charming villages.", img: hikingImg },
    { title: "Romantic Road", location: "Bavaria, Germany", desc: "Drive through medieval walled towns and stunning Bavarian countryside.", img: adventureImg2 },
  ],
  Portugal: [
    { title: "Lisbon City Tour", location: "Lisbon, Portugal", desc: "Explore the hilly capital with its trams, Fado music, and stunning viewpoints.", img: cityImg },
    { title: "Algarve Beaches", location: "Algarve, Portugal", desc: "Relax on dramatic golden cliffs and stunning beaches of southern Portugal.", img: beachImg },
    { title: "Sintra Palace Tour", location: "Sintra, Portugal", desc: "Visit colorful fairy-tale palaces nestled in the misty hills near Lisbon.", img: historyImg },
    { title: "Douro Valley Wine", location: "Douro Valley, Portugal", desc: "Cruise the Douro River through terraced vineyards producing world-famous Port wine.", img: wineImg },
    { title: "Madeira Island", location: "Madeira, Portugal", desc: "Explore the lush volcanic island with dramatic cliffs, levada walks, and flowers.", img: islandImg2 },
    { title: "Azores Adventure", location: "Azores, Portugal", desc: "Hike volcanic craters, swim in hot springs, and whale watch in the mid-Atlantic.", img: adventureImg },
  ],
  Netherlands: [
    { title: "Amsterdam Canal Tour", location: "Amsterdam, Netherlands", desc: "Cruise the iconic canals lined with 17th-century merchant houses.", img: cruiseImg2 },
    { title: "Keukenhof Tulip Gardens", location: "Lisse, Netherlands", desc: "Walk through the world's most beautiful spring flower garden with millions of tulips.", img: cultureImg2 },
    { title: "Anne Frank House", location: "Amsterdam, Netherlands", desc: "Visit the moving museum where Anne Frank wrote her famous diary.", img: historyImg },
    { title: "Windmills of Kinderdijk", location: "Kinderdijk, Netherlands", desc: "Explore 19 iconic windmills in a UNESCO World Heritage landscape.", img: cultureImg },
    { title: "Cycling Tour", location: "Nationwide, Netherlands", desc: "Cycle through tulip fields, coastal dunes, and charming Dutch villages.", img: adventureImg2 },
    { title: "Rijksmuseum & Art", location: "Amsterdam, Netherlands", desc: "Discover Rembrandt and Vermeer masterpieces in one of Europe's finest museums.", img: historyImg2 },
  ],
  Austria: [
    { title: "Vienna City Tour", location: "Vienna, Austria", desc: "Explore the imperial capital — Schönbrunn Palace, opera houses, and coffee houses.", img: cityImg2 },
    { title: "Hallstatt Village", location: "Hallstatt, Austria", desc: "Visit the world's most photographed village on the shores of a stunning alpine lake.", img: mountainImg },
    { title: "Salzburg Mozart Tour", location: "Salzburg, Austria", desc: "Explore Mozart's birthplace and the setting of The Sound of Music.", img: cultureImg },
    { title: "Austrian Alps Skiing", location: "Innsbruck & Kitzbühel, Austria", desc: "Ski world-class slopes in the heart of the Austrian Alps.", img: skiingImg },
    { title: "Danube River Cruise", location: "Danube, Austria", desc: "Cruise the Blue Danube past castles, monasteries, and vineyards.", img: cruiseImg },
    { title: "Grossglockner Drive", location: "Carinthia, Austria", desc: "Drive Austria's most spectacular alpine road with breathtaking mountain views.", img: mountainImg2 },
  ],
  Croatia: [
    { title: "Dubrovnik Old Town", location: "Dubrovnik, Croatia", desc: "Walk the ancient city walls of the Pearl of the Adriatic.", img: historyImg },
    { title: "Plitvice Lakes", location: "Plitvice, Croatia", desc: "Explore a UNESCO World Heritage site of cascading turquoise lakes and waterfalls.", img: adventureImg },
    { title: "Hvar Island", location: "Hvar, Croatia", desc: "Enjoy stunning beaches, lavender fields, and vibrant nightlife on this beautiful island.", img: islandImg1 },
    { title: "Sailing the Adriatic", location: "Dalmatian Coast, Croatia", desc: "Sail between stunning islands along Croatia's breathtaking coastline.", img: cruiseImg2 },
    { title: "Split City Tour", location: "Split, Croatia", desc: "Explore Diocletian's Palace — a living Roman monument in the heart of the city.", img: historyImg2 },
    { title: "Krka Waterfalls", location: "Krka NP, Croatia", desc: "Swim beneath stunning waterfalls in this beautiful national park.", img: beachImg2 },
  ],
  Norway: [
    { title: "Northern Lights", location: "Tromsø, Norway", desc: "Witness the magical Aurora Borealis dancing across the Arctic sky.", img: adventureImg },
    { title: "Fjord Cruise", location: "Geirangerfjord, Norway", desc: "Cruise through UNESCO-listed fjords with towering cliffs and cascading waterfalls.", img: cruiseImg },
    { title: "Bergen City Tour", location: "Bergen, Norway", desc: "Explore the colorful Bryggen wharf and gateway to Norway's fjord country.", img: cityImg2 },
    { title: "Lofoten Islands", location: "Lofoten, Norway", desc: "Discover dramatic Arctic scenery, fishing villages, and midnight sun.", img: islandImg2 },
    { title: "Dog Sledding", location: "Svalbard, Norway", desc: "Mush through the Arctic wilderness on an exhilarating dog sled adventure.", img: adventureImg2 },
    { title: "Trolltunga Hike", location: "Hardanger, Norway", desc: "Hike to the iconic rock jutting horizontally above a stunning fjord.", img: hikingImg },
  ],
  Iceland: [
    { title: "Northern Lights Hunt", location: "Reykjavik, Iceland", desc: "Chase the Aurora Borealis across Iceland's dramatic volcanic landscapes.", img: adventureImg2 },
    { title: "Golden Circle Tour", location: "Southwest Iceland", desc: "Visit Þingvellir, the Geysir hot spring, and the mighty Gullfoss waterfall.", img: adventureImg },
    { title: "Blue Lagoon Spa", location: "Grindavík, Iceland", desc: "Soak in the world-famous geothermal spa with its milky blue mineral-rich waters.", img: wellnessImg },
    { title: "Glacier Hiking", location: "Vatnajökull, Iceland", desc: "Trek across Europe's largest glacier with crampons and ice axes.", img: mountainImg },
    { title: "Whale Watching", location: "Húsavík, Iceland", desc: "Spot humpback whales, minke whales, and dolphins in Iceland's whale capital.", img: islandImg1 },
    { title: "Lava Cave Exploration", location: "Raufarhólshellir, Iceland", desc: "Explore one of Iceland's longest and most impressive lava tunnels.", img: historyImg2 },
  ],
  "Czech Republic": [
    { title: "Prague Castle & Old Town", location: "Prague, Czech Republic", desc: "Explore one of Europe's most beautiful cities with its fairy-tale castle and bridges.", img: historyImg },
    { title: "Charles Bridge Walk", location: "Prague, Czech Republic", desc: "Stroll across the iconic medieval bridge lined with baroque statues.", img: cultureImg },
    { title: "Český Krumlov", location: "South Bohemia, Czech Republic", desc: "Visit the perfectly preserved medieval town with its stunning castle.", img: historyImg2 },
    { title: "Czech Beer Tour", location: "Pilsen & Prague, Czech Republic", desc: "Tour the birthplace of Pilsner beer and sample world-famous Czech brews.", img: cultureImg2 },
    { title: "Bohemian Switzerland", location: "North Bohemia, Czech Republic", desc: "Hike through dramatic sandstone rock formations and deep gorges.", img: hikingImg },
    { title: "Kutná Hora Bone Church", location: "Kutná Hora, Czech Republic", desc: "Visit the extraordinary ossuary decorated with the bones of 40,000 people.", img: adventureImg },
  ],
  Scotland: [
    { title: "Highland Castle Tour", location: "Scottish Highlands", desc: "Explore dramatic highland scenery dotted with ancient castles and lochs.", img: historyImg },
    { title: "Isle of Skye", location: "Isle of Skye, Scotland", desc: "Discover the most dramatic and beautiful island in the British Isles.", img: mountainImg2 },
    { title: "Loch Ness", location: "Inverness, Scotland", desc: "Cruise the mysterious Loch Ness and explore the ruins of Urquhart Castle.", img: cruiseImg2 },
    { title: "Edinburgh Festival", location: "Edinburgh, Scotland", desc: "Experience the world's largest arts festival in Scotland's stunning capital.", img: cultureImg },
    { title: "West Highland Way", location: "Scottish Highlands", desc: "Hike Scotland's most famous long-distance trail through breathtaking scenery.", img: hikingImg },
    { title: "Whisky Distillery Tour", location: "Speyside, Scotland", desc: "Tour legendary distilleries and taste some of the world's finest single malts.", img: wineImg },
  ],
};

export default function Europe() {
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
        <img src={heroImg} alt="Europe" className="absolute w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 px-8 md:px-20 max-w-2xl" data-aos="fade-right">
          <span className="text-sm uppercase tracking-widest text-[#C5A46D] font-semibold">The Old World Awaits</span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mt-3 mb-5">
            Explore <span className="text-[#C5A46D]">Europe</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            From the Eiffel Tower to the Greek islands, the Swiss Alps to the Norwegian fjords — Europe is a continent of timeless beauty, rich history, and unforgettable experiences.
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
          {[["44", "Countries"], ["15+", "Destinations"], ["750M", "People"]].map(([num, label], i) => (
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
