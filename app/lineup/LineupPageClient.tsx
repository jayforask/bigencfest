"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ARTISTS } from "@/lib/data";

const days = ["Tümü", "Gün 1", "Gün 2", "Gün 3"];

export default function LineupPageClient() {
  const [activeDay, setActiveDay] = useState("Tümü");

  const filtered =
    activeDay === "Tümü"
      ? ARTISTS
      : ARTISTS.filter((a) => a.day === activeDay);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1a0810] to-[#080808] py-20 mb-12">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#ff3366]/10 blur-[100px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#ff3366] text-xs font-bold tracking-widest uppercase mb-3">
              BIGENCFEST 2025
            </p>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              LINE<span className="gradient-text">UP</span>
            </h1>
            <p className="text-zinc-400 text-lg">
              15–17 Ağustos · Konyaaltı Sahil Amfisi, Antalya
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Day Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex gap-2 mb-10 flex-wrap"
          role="group"
          aria-label="Günlere göre filtrele"
        >
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeDay === day
                  ? "bg-[#ff3366] text-white shadow-lg shadow-[#ff3366]/25"
                  : "glass text-zinc-400 hover:text-white border border-white/5"
              }`}
              aria-pressed={activeDay === day}
            >
              {day}
            </button>
          ))}
        </motion.div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((artist, i) => (
            <motion.article
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="artist-card group relative bg-[#141414] rounded-2xl overflow-hidden border border-white/5 hover:border-[#ff3366]/30"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={artist.image}
                  alt={`${artist.name} - ${artist.genre}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-transparent" aria-hidden="true" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#ff3366]/90 text-white text-[10px] font-bold">
                    {artist.day}
                  </span>
                  {artist.headliner && (
                    <span className="px-2.5 py-1 rounded-full bg-[#ffd700]/90 text-black text-[10px] font-bold">
                      HEADLINER
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h2 className="text-white font-bold text-lg leading-tight mb-1">
                  {artist.name}
                </h2>
                <p className="text-zinc-500 text-xs mb-3">{artist.genre} · {artist.country}</p>
                <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2 mb-4">
                  {artist.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <span className="text-zinc-600 text-xs">{artist.stage}</span>
                  <span className="text-[#ffd700] text-xs font-bold">{artist.time}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-zinc-600">
            Bu gün için sanatçı bulunamadı.
          </div>
        )}
      </div>
    </div>
  );
}
