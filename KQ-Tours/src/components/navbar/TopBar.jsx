import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function TopBar() {
  return (
    <div className="bg-[#0a0a0a] text-[#C5A46D] px-4 md:px-8 py-2 flex items-center justify-between text-xs md:text-sm border-b border-[#1a1a1a]">
      <div className="font-semibold tracking-wide">WELCOME TO KQAFRIKA TOURS</div>
      <div className="hidden md:block text-center text-xs tracking-widest text-[#8C7A4F]">
        Curating Timeless Travel Experiences Across the Globe
      </div>
      <div className="flex items-center gap-4">
        <FaFacebookF className="cursor-pointer hover:text-[#E6C200] transition duration-300" />
        <FaInstagram className="cursor-pointer hover:text-[#E6C200] transition duration-300" />
        <FaWhatsapp className="cursor-pointer hover:text-[#E6C200] transition duration-300" />
      </div>
    </div>
  );
}
