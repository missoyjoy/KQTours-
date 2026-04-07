import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { FaCcPaypal, FaCcVisa, FaCcMastercard } from "react-icons/fa";

// Local images
import Africa from "../assets/Africa.jpg";
import Europe from "../assets/Europe.jpg";
import Asia from "../assets/Asia.jpg";
import NorthAmerica from "../assets/NorthAmerica.png";
import SouthAmerica from "../assets/SouthAmerica.jpg";
import Australia from "../assets/Australia.jpg";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white mt-20 border-t border-[#1a1a1a]">

      <div className="px-6 md:px-20 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* 🌍 BRAND + ROTATING GLOBE */}
        <div className="space-y-4 flex flex-col items-center">
          <img
            src="https://i.pinimg.com/originals/cb/e0/5e/cbe05ed3a9d02b94b7dccb1df98a7691.gif"
            alt="Rotating Globe"
            className="w-40 h-40 md:w-64 md:h-64 object-contain"
          />
          <h2 className="text-2xl md:text-3xl font-bold text-[#C5A46D] tracking-widest">
            KQAFRIKA
          </h2>
          <p className="text-sm text-gray-400 max-w-xs text-center">
            Curating timeless travel experiences across the globe with elegance, comfort, and precision.
          </p>
        </div>

        {/* 📩 NEWSLETTER + GALLERY */}
        <div className="space-y-6">
          <h3 className="text-lg text-[#C5A46D] tracking-wide">Stay Connected</h3>

          {/* Newsletter */}
          <div className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 bg-[#111] border border-[#333] rounded text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#C5A46D]"
            />
            <button className="bg-[#C5A46D] text-black py-2 rounded text-sm font-semibold hover:bg-[#E6C200] transition">
              Subscribe
            </button>
          </div>

          {/* Mini Gallery */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 1, src: Africa, link: "/africa" },
              { id: 2, src: Europe, link: "/europe" },
              { id: 3, src: Asia, link: "/asia" },
              { id: 4, src: NorthAmerica, link: "/north-america" },
              { id: 5, src: SouthAmerica, link: "/south-america" },
              { id: 6, src: Australia, link: "/australia" },
            ].map((img) => (
              <Link
                key={img.id}
                to={img.link}
                className="h-24 rounded overflow-hidden group cursor-pointer relative"
              >
                <img
                  src={img.src}
                  alt={`Destination ${img.id}`}
                  className="w-full h-full object-cover rounded transform group-hover:scale-105 transition duration-300"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* 💳 QUOTATION + PAYMENTS */}
        <div className="space-y-6">
          <h3 className="text-lg text-[#C5A46D] tracking-wide">Get a Quote</h3>

          <p className="text-sm text-gray-400">
            Plan your next luxury journey with us. Get a personalized quotation today.
          </p>

          <button className="bg-[#C5A46D] text-black px-5 py-2 rounded-lg font-semibold hover:bg-[#E6C200] transition">
            Request Quote
          </button>

          <div className="flex gap-4 text-2xl text-gray-400 mt-4">
            <FaCcPaypal className="hover:text-[#C5A46D] transition cursor-pointer" />
            <FaCcVisa className="hover:text-[#C5A46D] transition cursor-pointer" />
            <FaCcMastercard className="hover:text-[#C5A46D] transition cursor-pointer" />
          </div>
        </div>

        {/* 📞 CONTACT + SOCIALS */}
        <div className="space-y-6">
          <h3 className="text-lg text-[#C5A46D] tracking-wide">Contact Us</h3>

          <div className="space-y-3 text-gray-400 text-sm">
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#C5A46D]" />
              Nairobi, Kenya
            </p>
            <p className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#C5A46D]" />
              +254 700 000 000
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-[#C5A46D]" />
              info@kqafrika.com
            </p>
          </div>

          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-[#E6C200] transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-[#E6C200] transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-[#E6C200] transition">
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-[#1a1a1a] text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} KQAFRIKA Tours. All rights reserved.
      </div>
    </footer>
  );
}







