import React, { useState } from "react";
import { FaTimes, FaPaperPlane } from "react-icons/fa";
import { GiCompass } from "react-icons/gi";
import vibrantImg from "../assets/Vibrant adventures await with KQ Afrika.png";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* POPUP */}
      {isOpen && (
        <div className="w-80 bg-[#111] rounded-3xl shadow-2xl border border-[#C5A46D]/30 overflow-hidden animate-fade-in">
          {/* Image - full display */}
          <div className="relative">
            <img src={vibrantImg} alt="Vibrant Adventures" className="w-full object-contain" />
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 bg-black/60 text-white rounded-full p-1 hover:bg-black transition"
            >
              <FaTimes size={12} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5">
            {!submitted ? (
              <>
                <p className="text-gray-400 text-sm mb-4">
                  Subscribe and get exclusive travel deals, destination guides, and adventure inspiration straight to your inbox.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full p-3 rounded-xl bg-[#1a1a1a] text-white border border-gray-700 focus:outline-none focus:border-[#C5A46D] text-sm"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#C5A46D] text-black py-3 rounded-xl font-bold hover:bg-[#E6C200] transition flex items-center justify-center gap-2 text-sm"
                  >
                    <FaPaperPlane /> Subscribe Now
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <p className="text-3xl mb-2">🎉</p>
                <p className="text-[#C5A46D] font-bold text-lg">You're in!</p>
                <p className="text-gray-400 text-sm mt-1">Get ready for vibrant adventures in your inbox.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TOGGLE BUTTON */}
      <button
        onClick={() => { setIsOpen(!isOpen); setSubmitted(false); }}
        className="bg-[#C5A46D] text-black p-4 rounded-full shadow-2xl hover:bg-[#E6C200] hover:scale-110 transition-all duration-300 flex items-center gap-2"
      >
        <GiCompass size={24} />
        {!isOpen && <span className="text-sm font-bold pr-1">Adventures Awaits</span>}
      </button>
    </div>
  );
}
