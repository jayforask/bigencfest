"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, MapPin, ChevronDown, Play } from "lucide-react";
import { FESTIVAL_INFO } from "@/lib/data";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.12 } },
};

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-bg"
      aria-label="Festival tanıtım"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[#ff3366]/8 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#ffd700]/5 blur-[100px]" />
        <div className="absolute top-0 right-1/4 w-[300px] h-[300px] rounded-full bg-purple-600/5 blur-[100px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-20">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center"
        >
          {/* Organizer badge */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <a
              href={FESTIVAL_INFO.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-[#ff3366]/20 text-[#ff3366] text-xs font-semibold tracking-widest uppercase mb-6 hover:border-[#ff3366]/50 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff3366] animate-pulse" aria-hidden="true" />
              Akdeniz Etkinlik Presents
            </a>
          </motion.div>

          {/* Main title */}
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-[clamp(3.5rem,12vw,8rem)] font-black leading-none tracking-tighter mb-2"
          >
            <span className="gradient-text">BIGENC</span>
            <span className="text-white">FEST</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-[clamp(1.2rem,3vw,2rem)] font-black text-[#ffd700] tracking-[0.3em] uppercase mb-6"
          >
            2025
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-zinc-300 text-lg sm:text-xl max-w-xl mb-8 leading-relaxed"
          >
            {FESTIVAL_INFO.tagline}
          </motion.p>

          {/* Date + Location */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mb-10"
          >
            <div className="flex items-center gap-2 text-zinc-300">
              <Calendar className="w-4 h-4 text-[#ff3366]" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-wide">
                {FESTIVAL_INFO.dates}
              </span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-zinc-700" aria-hidden="true" />
            <div className="flex items-center gap-2 text-zinc-300">
              <MapPin className="w-4 h-4 text-[#ffd700]" aria-hidden="true" />
              <span className="text-sm font-semibold tracking-wide">
                {FESTIVAL_INFO.location}
              </span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="/tickets"
              className="btn-primary text-base px-8 py-4 glow-pink"
            >
              Bilet Al
            </Link>
            <Link href="/lineup" className="btn-outline text-base px-8 py-4">
              <Play className="w-4 h-4" aria-hidden="true" />
              Lineup Görüntüle
            </Link>
          </motion.div>

          {/* Countdown strip */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-12 flex items-center gap-3 text-zinc-500 text-xs tracking-widest uppercase"
          >
            <span className="w-8 h-px bg-zinc-700" aria-hidden="true" />
            <span>3 Gün · 2 Sahne · 20+ Sanatçı</span>
            <span className="w-8 h-px bg-zinc-700" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-widest uppercase">Keşfet</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
