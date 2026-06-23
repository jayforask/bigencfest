"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Music, Info, Disc3, Calendar } from "lucide-react";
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

export default function ProgramPageClient() {
  const [activeDay, setActiveDay] = useState(0);
  const day = SCHEDULE[activeDay];
  const accent = dayAccent[day.color];

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0f0814] to-[#080808] py-20 mb-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#ff3366] text-xs font-bold tracking-widest uppercase mb-3">BIGENCFEST 2025</p>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              PROG<span className="gradient-text">RAM</span>
            </h1>
            <p className="text-zinc-400 text-lg">15–17 Ağustos · Konyaaltı Sahil Amfisi, Antalya</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Day Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex gap-3 mb-10 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Festival günleri"
        >
          {SCHEDULE.map((s, i) => (
            <button
              key={s.day}
              role="tab"
              aria-selected={activeDay === i}
              onClick={() => setActiveDay(i)}
              className="flex-shrink-0 px-6 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 text-left min-w-[160px]"
              style={
                activeDay === i
                  ? { background: `linear-gradient(135deg, ${dayAccent[s.color]}20, ${dayAccent[s.color]}08)`, borderColor: `${dayAccent[s.color]}40`, color: dayAccent[s.color], border: `1px solid ${dayAccent[s.color]}40` }
                  : { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "#71717a" }
              }
            >
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-black">{s.day}</span>
              </div>
              <span className="text-xs opacity-70">{s.date}</span>
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            {/* Timeline line */}
            <div
              className="absolute left-[72px] top-0 bottom-0 w-px"
              style={{ background: `linear-gradient(180deg, ${accent}40, transparent)` }}
              aria-hidden="true"
            />

            <div className="space-y-3">
              {day.events.map((event, i) => {
                const cfg = typeConfig[event.type] || typeConfig.info;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="flex items-start gap-4"
                  >
                    {/* Time */}
                    <div className="flex-shrink-0 w-16 text-right pt-4">
                      <span className="text-zinc-500 text-xs font-mono">{event.time}</span>
                    </div>

                    {/* Dot */}
                    <div className="flex-shrink-0 mt-3.5 relative z-10">
                      <div
                        className="w-4 h-4 rounded-full border-2 flex-shrink-0"
                        style={{
                          borderColor: event.type === "headliner" ? accent : "rgba(255,255,255,0.1)",
                          background: event.type === "headliner" ? `${accent}30` : "transparent",
                        }}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Card */}
                    <div className={`flex-1 p-4 rounded-xl border border-white/5 mb-1 ${event.type === "headliner" ? "bg-[#1a0810]" : "bg-[#111]"}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                            {event.type === "headliner" && <Music className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                            {event.type === "artist" && <Music className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                            {event.type === "dj" && <Disc3 className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                            {event.type === "info" && <Info className={`w-4 h-4 ${cfg.color}`} aria-hidden="true" />}
                          </div>
                          <div>
                            <p className={`font-semibold ${event.type === "headliner" ? "text-white text-base" : "text-zinc-300 text-sm"}`}>
                              {event.artist}
                            </p>
                            {event.stage && <p className="text-zinc-600 text-xs mt-0.5">{event.stage}</p>}
                          </div>
                        </div>
                        {event.type === "headliner" && (
                          <span className="flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#ff3366]/15 text-[#ff3366]">
                            HEADLINER
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
