"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { QrCode, Phone, MessageCircle, Ticket, Star } from "lucide-react";

export default function SmoorExperienceCenter() {
  const [showModal, setShowModal] = useState(false);
  const [guestName, setGuestName] = useState("");

  const gallery = [
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1481391032119-d89fee407e44?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=1600&auto=format&fit=crop",
  ];

  const experiences = [
    {
      title: "The Chocolate Journey",
      price: "₹2,999",
      desc: "Guided factory tour, buffet, tasting experience & custom chocolate bar.",
    },
    {
      title: "Luxury Family Experience",
      price: "₹5,999",
      desc: "Premium family package with live dessert experience and VIP seating.",
    },
    {
      title: "Corporate & Private Events",
      price: "Custom",
      desc: "Private event hosting, workshops, celebrations and luxury gatherings.",
    },
  ];

  return (
    <div className="bg-black text-white overflow-hidden font-sans">
      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="https://cdn.coverr.co/videos/coverr-hot-chocolate-being-poured-1560081383150?download=1080p"
        />

        <div className="absolute inset-0 bg-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-6"
        >
          <p className="uppercase tracking-[0.4em] text-sm text-[#d6b98c] mb-5">
            Bangalore’s Luxury Chocolate Destination
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-none max-w-6xl mx-auto">
            SMOOR
            <br />
            EXPERIENCE
            <br />
            CENTRE
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg md:text-2xl text-gray-300 leading-relaxed">
            Discover the art of couverture chocolate making through immersive storytelling, live workshops, buffet dining and luxury tasting experiences.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-10">
            <button
              onClick={() => setShowModal(true)}
              className="bg-[#c08b46] hover:bg-[#d8a25d] text-black px-10 py-5 rounded-full text-lg font-bold transition"
            >
              Reserve Experience
            </button>

            <a
              href="https://wa.me/919962305191"
              target="_blank"
              className="border border-white/30 px-10 py-5 rounded-full text-lg font-semibold backdrop-blur-md hover:bg-white hover:text-black transition"
            >
              WhatsApp Concierge
            </a>
          </div>
        </motion.div>
      </section>

      {/* STORY SECTION */}
      <section className="py-32 px-6 bg-[#0f0b09]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={gallery[0]}
              className="rounded-[40px] shadow-2xl h-[700px] w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="uppercase tracking-[0.3em] text-[#c08b46] mb-5">
              The Experience
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              More Than A Factory Tour
            </h2>

            <p className="text-xl text-gray-300 mt-8 leading-relaxed">
              Step inside an immersive chocolate world where guests witness bean-to-bar craftsmanship, create personalized chocolate bars, indulge in gourmet buffets, and unlock exclusive access to premium desserts and curated retail experiences.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                <h3 className="text-4xl font-bold text-[#c08b46]">90 min</h3>
                <p className="text-gray-300 mt-2">Guided Experience</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                <h3 className="text-4xl font-bold text-[#c08b46]">30%</h3>
                <p className="text-gray-300 mt-2">Exclusive Store Discount</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 bg-[#15100d] overflow-hidden">
        <div className="px-6 mb-16 text-center">
          <p className="uppercase tracking-[0.3em] text-[#c08b46] mb-5">
            Explore
          </p>
          <h2 className="text-5xl md:text-7xl font-black">
            Chocolate Gallery
          </h2>
        </div>

        <div className="flex gap-8 overflow-x-auto px-6 pb-10 snap-x snap-mandatory">
          {gallery.map((img, idx) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              key={idx}
              className="min-w-[90%] md:min-w-[45%] lg:min-w-[32%] snap-center"
            >
              <img
                src={img}
                className="h-[600px] w-full object-cover rounded-[40px] shadow-2xl"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE CARDS */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[0.3em] text-[#c08b46] mb-5">
              Tickets
            </p>
            <h2 className="text-5xl md:text-7xl font-black">
              Choose Your Experience
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {experiences.map((item, idx) => (
              <motion.div
                whileHover={{ y: -10 }}
                key={idx}
                className="bg-gradient-to-b from-[#2c1a11] to-[#120c08] border border-[#5f3d28] rounded-[40px] p-10 shadow-2xl"
              >
                <div className="flex items-center gap-2 text-[#c08b46] mb-6">
                  <Star />
                  Premium Access
                </div>

                <h3 className="text-3xl font-black leading-tight">
                  {item.title}
                </h3>

                <p className="text-5xl font-black text-[#d6b98c] mt-8">
                  {item.price}
                </p>

                <p className="text-gray-300 mt-6 text-lg leading-relaxed">
                  {item.desc}
                </p>

                <button
                  onClick={() => setShowModal(true)}
                  className="mt-10 w-full bg-[#c08b46] text-black py-5 rounded-2xl font-bold text-lg hover:scale-105 transition"
                >
                  Book Experience
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVATE EVENTS */}
      <section className="py-32 px-6 bg-[#140e0b]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-[#c08b46] mb-5">
              Exclusive Events
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              Host Luxury Gatherings
            </h2>

            <p className="text-xl text-gray-300 mt-8 leading-relaxed">
              Perfect for birthdays, proposals, corporate celebrations, workshops and curated luxury experiences.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <a
                href="https://wa.me/919962305191"
                target="_blank"
                className="bg-green-600 px-8 py-5 rounded-full flex items-center gap-3 font-semibold"
              >
                <MessageCircle /> WhatsApp
              </a>

              <a
                href="tel:+919962305191"
                className="bg-white text-black px-8 py-5 rounded-full flex items-center gap-3 font-semibold"
              >
                <Phone /> Call Now
              </a>
            </div>
          </div>

          <img
            src={gallery[2]}
            className="rounded-[40px] shadow-2xl h-[650px] object-cover w-full"
          />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-3xl font-black">SMOOR Experience Centre</h3>
            <p className="text-gray-400 mt-2">
              Bangalore’s immersive luxury chocolate destination.
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://wa.me/919962305191"
              target="_blank"
              className="bg-green-600 px-6 py-4 rounded-full font-semibold"
            >
              WhatsApp Concierge
            </a>
          </div>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center px-6">
          <div className="bg-[#1a120e] border border-[#5f3d28] rounded-[40px] p-10 max-w-2xl w-full relative overflow-hidden">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 text-white text-3xl"
            >
              ×
            </button>

            <div className="flex items-center gap-3 text-[#c08b46] mb-6">
              <Ticket />
              Digital Experience Pass
            </div>

            <h2 className="text-4xl font-black leading-tight">
              Your Chocolate Boarding Pass
            </h2>

            <p className="text-gray-300 mt-4 text-lg">
              Generate your personalized QR experience ticket and add it to Apple Wallet or Google Wallet.
            </p>

            <input
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Enter Guest Name"
              className="mt-8 w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-lg outline-none"
            />

            <div className="mt-10 bg-black rounded-[30px] p-8 border border-white/10">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-400">Guest</p>
                  <h3 className="text-3xl font-black mt-1">
                    {guestName || "Your Name"}
                  </h3>

                  <p className="text-gray-400 mt-6">Experience</p>
                  <h4 className="text-xl font-bold mt-1">
                    The Chocolate Journey
                  </h4>
                </div>

                <div className="bg-white p-4 rounded-2xl text-black">
                  <QrCode size={100} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-10 text-sm">
                <div>
                  <p className="text-gray-400">Date</p>
                  <h4 className="font-bold mt-1">22 May 2026</h4>
                </div>

                <div>
                  <p className="text-gray-400">Entry Slot</p>
                  <h4 className="font-bold mt-1">06:00 PM</h4>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5 mt-10">
              <button className="bg-white text-black py-5 rounded-2xl font-bold text-lg hover:scale-105 transition">
                Add to Apple Wallet
              </button>

              <button className="bg-[#c08b46] text-black py-5 rounded-2xl font-bold text-lg hover:scale-105 transition">
                Add to Google Wallet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
