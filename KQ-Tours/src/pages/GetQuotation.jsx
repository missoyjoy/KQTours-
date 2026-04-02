// src/pages/GetQuotation.jsx
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Modal from "react-modal";

Modal.setAppElement("#root");

const services = ["Travel Consultation", "Flight Booking", "Hotel & Accommodation", "Itinerary Planning", "Travel Support", "Transport & Logistics"];
const continents = ["Africa", "Europe", "Asia", "North America", "South America", "Australia", "Antarctica"];
const transports = ["Aeroplane", "Bus", "Ship", "Train", "Car Rental"];
const payments = ["Visa", "MasterCard", "PayPal", "Stripe", "Bank Transfer", "M-Pesa"];

function calculateAge(dob) {
  if (!dob) return "";
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

export default function GetQuotation() {
  const [formData, setFormData] = useState({
    name: "", dob: null, age: "", nationality: "", phone: "", email: "",
    serviceType: "", continent: "", numberOfPeople: 1,
    departureDate: null, returnDate: null, transport: "", paymentMethod: "", notes: "",
  });
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [code, setCode] = useState("");

  const handleDOB = (date) => {
    setFormData({ ...formData, dob: date, age: calculateAge(date) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCode("KQT-" + Math.floor(Math.random() * 100000));
    setModalIsOpen(true);
  };

  const inputClass = "w-full p-3 rounded-lg bg-[#1a1a1a] text-gray-200 border border-gray-700 focus:outline-none focus:border-[#C5A46D] transition";
  const labelClass = "block mb-2 text-sm font-semibold text-[#C5A46D]";

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-[40vh] flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1200] to-[#0a0a0a]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_#C5A46D_0%,_transparent_70%)]" />
        <div className="relative z-10">
          <p className="text-sm uppercase tracking-widest text-[#C5A46D] mb-3 font-semibold">Personalized Travel</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            Get a <span className="text-[#C5A46D]">Quotation</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Fill in your details and we'll craft a personalized travel plan just for you.
          </p>
        </div>
      </section>

      {/* FORM */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <form onSubmit={handleSubmit} className="bg-[#111] rounded-3xl shadow-2xl p-10 space-y-10">

          {/* PERSONAL INFO */}
          <div>
            <h2 className="text-xl font-bold text-[#C5A46D] border-b border-[#C5A46D]/30 pb-3 mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Full Name</label>
                <input type="text" placeholder="Your full name" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Nationality</label>
                <input type="text" placeholder="Your nationality" value={formData.nationality}
                  onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
                  className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Date of Birth</label>
                <DatePicker
                  selected={formData.dob}
                  onChange={handleDOB}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Select date of birth"
                  className={inputClass}
                  maxDate={new Date()}
                  showYearDropdown
                  scrollableYearDropdown
                  required
                />
              </div>
              <div>
                <label className={labelClass}>Age (Auto-calculated)</label>
                <input type="text" value={formData.age ? `${formData.age} years old` : ""}
                  readOnly placeholder="Auto-filled from date of birth"
                  className={`${inputClass} cursor-not-allowed opacity-70`} />
              </div>
              <div>
                <label className={labelClass}>Phone Number</label>
                <input type="tel" placeholder="+254 700 000 000" value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Email Address</label>
                <input type="email" placeholder="you@example.com" value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass} required />
              </div>
            </div>
          </div>

          {/* TRIP DETAILS */}
          <div>
            <h2 className="text-xl font-bold text-[#C5A46D] border-b border-[#C5A46D]/30 pb-3 mb-6">Trip Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Type of Service</label>
                <select value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className={inputClass} required>
                  <option value="">Select a service</option>
                  {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Destination Continent</label>
                <select value={formData.continent}
                  onChange={(e) => setFormData({ ...formData, continent: e.target.value })}
                  className={inputClass} required>
                  <option value="">Select a continent</option>
                  {continents.map((c, i) => <option key={i} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Departure Date</label>
                <DatePicker
                  selected={formData.departureDate}
                  onChange={(date) => setFormData({ ...formData, departureDate: date })}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Select departure date"
                  className={inputClass}
                  minDate={new Date()}
                  required
                />
              </div>
              <div>
                <label className={labelClass}>Return Date</label>
                <DatePicker
                  selected={formData.returnDate}
                  onChange={(date) => setFormData({ ...formData, returnDate: date })}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Select return date"
                  className={inputClass}
                  minDate={formData.departureDate || new Date()}
                  required
                />
              </div>
              <div>
                <label className={labelClass}>Number of Travelers</label>
                <input type="number" min={1} value={formData.numberOfPeople}
                  onChange={(e) => setFormData({ ...formData, numberOfPeople: e.target.value })}
                  className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Preferred Transport</label>
                <select value={formData.transport}
                  onChange={(e) => setFormData({ ...formData, transport: e.target.value })}
                  className={inputClass} required>
                  <option value="">Select transport</option>
                  {transports.map((t, i) => <option key={i} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Payment Method</label>
                <select value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                  className={inputClass} required>
                  <option value="">Select payment</option>
                  {payments.map((p, i) => <option key={i} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* ADDITIONAL NOTES */}
          <div>
            <h2 className="text-xl font-bold text-[#C5A46D] border-b border-[#C5A46D]/30 pb-3 mb-6">Additional Notes</h2>
            <textarea
              rows={4}
              placeholder="Any special requests, preferences or requirements..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="text-center">
            <button type="submit"
              className="bg-[#C5A46D] text-black px-12 py-4 rounded-xl font-bold text-lg hover:bg-[#E6C200] transition shadow-lg">
              Submit Quotation Request
            </button>
          </div>
        </form>
      </section>

      {/* MODAL */}
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        className="max-w-lg mx-auto mt-20 bg-[#111] p-8 rounded-3xl shadow-2xl outline-none border border-[#C5A46D]/30"
        overlayClassName="fixed inset-0 bg-black/80 flex items-start justify-center z-50 px-4"
      >
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">✈️</div>
          <h2 className="text-3xl font-bold text-[#C5A46D]">Quotation Submitted!</h2>
          <p className="text-gray-400 mt-2 text-sm">We'll get back to you shortly with your personalized quote.</p>
        </div>

        <div className="bg-[#1a1a1a] rounded-2xl p-6 space-y-2 text-sm mb-6">
          {[
            ["Name", formData.name],
            ["Age", formData.age ? `${formData.age} years old` : ""],
            ["Nationality", formData.nationality],
            ["Phone", formData.phone],
            ["Email", formData.email],
            ["Service", formData.serviceType],
            ["Destination", formData.continent],
            ["Departure", formData.departureDate?.toLocaleDateString()],
            ["Return", formData.returnDate?.toLocaleDateString()],
            ["Travelers", formData.numberOfPeople],
            ["Transport", formData.transport],
            ["Payment", formData.paymentMethod],
          ].map(([label, value], i) => (
            <div key={i} className="flex justify-between">
              <span className="text-gray-500">{label}</span>
              <span className="text-gray-200 font-medium">{value}</span>
            </div>
          ))}
        </div>

        <div className="text-center mb-6">
          <p className="text-gray-400 text-sm mb-1">Your Quotation Code</p>
          <span className="text-2xl font-bold text-[#C5A46D] tracking-widest">{code}</span>
        </div>

        <div className="text-center">
          <button onClick={() => setModalIsOpen(false)}
            className="bg-[#C5A46D] text-black px-8 py-3 rounded-xl font-bold hover:bg-[#E6C200] transition">
            Close
          </button>
        </div>
      </Modal>
    </main>
  );
}
