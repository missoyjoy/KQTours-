import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

export default function MainNavbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const toggleMenu = (menu) => setOpenMenu(openMenu === menu ? null : menu);
  const toggleMobileDropdown = (menu) => setMobileDropdown(mobileDropdown === menu ? null : menu);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest("nav")) setOpenMenu(null);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const closeAll = () => {
    setMobileOpen(false);
    setMobileDropdown(null);
  };

  return (
    <nav className="bg-black text-white px-6 md:px-8 py-4 flex justify-between items-center border-t border-[#C5A46D] z-30 relative">

      {/* LOGO */}
      <Link to="/" className="text-2xl font-bold text-[#C5A46D] tracking-wider">KQAFRIKA</Link>

      {/* DESKTOP MENU */}
      <ul className="hidden lg:flex gap-8 items-center font-medium">

        <li><Link to="/" className="hover:text-[#C5A46D] transition">Home</Link></li>

        {/* About Us */}
        <li className="relative">
          <button onClick={() => toggleMenu("about")} className="hover:text-[#C5A46D] transition flex items-center gap-1">
            About Us <FaChevronDown className="text-[#C5A46D] text-xs" />
          </button>
          {openMenu === "about" && (
            <ul className="absolute top-full left-0 mt-3 bg-[#111] text-white p-4 shadow-2xl space-y-2 rounded-xl w-56 border border-[#8C7A4F] z-50">
              <li><Link to="/aboutkqafrika" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">About KQAFRIKA</Link></li>
              <li><Link to="/services" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">Our Services</Link></li>
              <li><Link to="/partners" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">Our Partners</Link></li>
            </ul>
          )}
        </li>

        {/* Destinations */}
        <li className="relative">
          <button onClick={() => toggleMenu("destinations")} className="hover:text-[#C5A46D] transition flex items-center gap-1">
            Destinations <FaChevronDown className="text-[#C5A46D] text-xs" />
          </button>
          {openMenu === "destinations" && (
            <ul className="absolute top-full left-0 mt-3 bg-[#111] text-white p-4 shadow-2xl space-y-2 rounded-xl w-56 border border-[#8C7A4F] z-50">
              {["Africa","Europe","Asia","North America","South America","Australia","Antarctica"].map((d) => (
                <li key={d}><Link to={`/${d.toLowerCase().replace(" ", "-")}`} onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">{d}</Link></li>
              ))}
            </ul>
          )}
        </li>

        {/* Packages */}
        <li className="relative">
          <button onClick={() => toggleMenu("packages")} className="hover:text-[#C5A46D] transition flex items-center gap-1">
            Packages <FaChevronDown className="text-[#C5A46D] text-xs" />
          </button>
          {openMenu === "packages" && (
            <ul className="absolute top-full left-0 mt-3 bg-[#111] text-white p-4 shadow-2xl space-y-2 rounded-xl w-56 border border-[#8C7A4F] z-50">
              <li><Link to="/personal" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">Personal</Link></li>
              <li><Link to="/family" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">Family</Link></li>
              <li><Link to="/corporate" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">Corporate</Link></li>
              <li><Link to="/state-visits" onClick={() => setOpenMenu(null)} className="hover:text-[#E6C200] transition block">State Visits</Link></li>
            </ul>
          )}
        </li>

        <li><Link to="/popular-routes" className="hover:text-[#C5A46D] transition">Popular Routes</Link></li>

        <li>
          <Link to="/login" className="border border-[#8C7A4F] px-5 py-2 rounded-lg hover:bg-[#C5A46D] hover:text-black transition font-semibold">
            Login
          </Link>
        </li>
      </ul>

      {/* HAMBURGER */}
      <button className="lg:hidden text-[#C5A46D] text-2xl" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-black border-t border-[#C5A46D] z-50 px-6 py-6 flex flex-col gap-4 lg:hidden">

          <Link to="/" onClick={closeAll} className="hover:text-[#C5A46D] transition py-2 border-b border-[#1a1a1a]">Home</Link>

          {/* About Us Mobile */}
          <div>
            <button onClick={() => toggleMobileDropdown("about")} className="w-full flex justify-between items-center hover:text-[#C5A46D] transition py-2 border-b border-[#1a1a1a]">
              About Us <FaChevronDown className={`text-[#C5A46D] text-xs transition ${mobileDropdown === "about" ? "rotate-180" : ""}`} />
            </button>
            {mobileDropdown === "about" && (
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <Link to="/aboutkqafrika" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">About KQAFRIKA</Link>
                <Link to="/services" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">Our Services</Link>
                <Link to="/partners" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">Our Partners</Link>
              </div>
            )}
          </div>

          {/* Destinations Mobile */}
          <div>
            <button onClick={() => toggleMobileDropdown("destinations")} className="w-full flex justify-between items-center hover:text-[#C5A46D] transition py-2 border-b border-[#1a1a1a]">
              Destinations <FaChevronDown className={`text-[#C5A46D] text-xs transition ${mobileDropdown === "destinations" ? "rotate-180" : ""}`} />
            </button>
            {mobileDropdown === "destinations" && (
              <div className="pl-4 mt-2 flex flex-col gap-2">
                {["Africa","Europe","Asia","North America","South America","Australia","Antarctica"].map((d) => (
                  <Link key={d} to={`/${d.toLowerCase().replace(" ", "-")}`} onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">{d}</Link>
                ))}
              </div>
            )}
          </div>

          {/* Packages Mobile */}
          <div>
            <button onClick={() => toggleMobileDropdown("packages")} className="w-full flex justify-between items-center hover:text-[#C5A46D] transition py-2 border-b border-[#1a1a1a]">
              Packages <FaChevronDown className={`text-[#C5A46D] text-xs transition ${mobileDropdown === "packages" ? "rotate-180" : ""}`} />
            </button>
            {mobileDropdown === "packages" && (
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <Link to="/personal" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">Personal</Link>
                <Link to="/family" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">Family</Link>
                <Link to="/corporate" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">Corporate</Link>
                <Link to="/state-visits" onClick={closeAll} className="text-gray-400 hover:text-[#C5A46D] transition py-1">State Visits</Link>
              </div>
            )}
          </div>

          <Link to="/popular-routes" onClick={closeAll} className="hover:text-[#C5A46D] transition py-2 border-b border-[#1a1a1a]">Popular Routes</Link>

          <Link to="/login" onClick={closeAll} className="bg-[#C5A46D] text-black px-5 py-3 rounded-lg font-semibold text-center hover:bg-[#E6C200] transition">
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
