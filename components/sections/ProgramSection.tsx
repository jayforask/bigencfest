"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Music, Info, Disc3, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SCHEDULE } from "@/lib/data";

const typeConfig: Record<string, { color: string; bg: string }> = {
  headliner: { color: "text-[#ff3366]", bg: "bg-[#ff3366]/10" },
  artist: { color: "text-[#ffd700]", bg: "bg-[#ffd700]/10" },
  dj: { color: "text-purple-400", bg: "bg-purple-400/10" },
  info: { color: "text-zinc-400", bg: "bg-white/5" },
};

const dayAccent: Record<string, string> = {
  pink: "#ff3366",
  gold: "#ffd700",
  purple: "#8b5cf6",
};

export default function ProgramSection() {
  const [activeDay, setActiveDay] = useState(0);

  const day = SCHEDULE[activeDay];
  const accent = dayAccent[day.color];

  return (
    <section
      id="program"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
      aria-labelledby="program-heading"
    >
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/5 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="section-divider" aria-hidden="true" />
            <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">
              Program
            </span>
          </div>
          <h2
            id="program-heading"
            className="text-4xl sm:text-5xl font-black text-white"
          >
            Festival Programı
          </h2>
          <p className="text-zinc-400 mt-3">
            3 gün boyunca iki sahnede kesintisiz müzik.
          </p>
        </motion.div>

        {/* Day Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none"
          role="tablist"
          aria-label="Festival günleri"
        >
          {SCHEDULE.map((s, i) => (
            <button
              key={s.day}
              role="tab"
              aria-selected={activeDay === i}
              aria-controls={`panel-day-${i}`}
              id={`tab-day-${i}`}
              onClick={() => setActiveDay(i)}
              className={`flex-shrink-0 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeDay === i
                  ? "text-white"
                  : "glass text-zinc-400 hover:text-white"
              }`}
              style={
                activeDay === i
                  ? { background: dayAccent[s.color], boxShadow: `0 4px 20px ${dayAccent[s.color]}40` }
                  : {}
              }
            >
              <span className="block font-bold">{s.day}</span>
              <span className="block text-xs opacity-70">{s.date}</span>
            </button>
          ))}
        </motion.div>

        {/* Schedule List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            id={`panel-day-${activeDay}`}
            role="tabpanel"
            aria-labelledby={`tab-day-${activeDay}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-2"
          >
            {day.events.map((event, i) => {
              const cfg = typeConfig[event.type] || typeConfig.info;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className="schedule-item flex items-center gap-4 p-4 rounded-xl bg-[#141414] border border-white/5 pl-5"
                >
                  {/* Time */}
                  <div className="flex items-center gap-1.5 flex-shrink-0 w-16">
                    <Clock className="w-3 h-3 text-zinc-600 flex-shrink-0" aria-hidden="true" />
                    <span className="text-zinc-400 text-sm font-mono font-semibold">
                      {event.time}
                    </span>
                  </div>

                  {/* Type icon */}
                  <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                    {event.type === "headliner" && <Music className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                    {event.type === "artist" && <Music className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                    {event.type === "dj" && <Disc3 className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                    {event.type === "info" && <Info className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                  </div>

                  {/* Artist */}
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold truncate ${event.type === "headliner" ? "text-white text-base" : "text-zinc-300 text-sm"}`}>
                      {event.artist}
                    </p>
                    {event.stage && (
                      <p className="text-zinc-600 text-xs mt-0.5">{event.stage}</p>
                    )}
                  </div>

                  {/* Headliner badge */}
                  {event.type === "headliner" && (
                    <span className="flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#ff3366]/15 text-[#ff3366] tracking-wide">
                      HEADLINER
                    </span>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <Link href="/program" className="btn-outline text-sm">
            Tam Programı Gör
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
