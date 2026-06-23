"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mic2 } from "lucide-react";
import { ARTISTS } from "@/lib/data";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

const headliners = ARTISTS.filter((a) => a.headliner).slice(0, 4);

export default function LineupSection() {
  return (
    <section
      id="lineup"
      className="py-24 bg-[#080808] relative overflow-hidden"
      aria-labelledby="lineup-heading"
    >
      {/* BG accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff3366]/5 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="section-divider" aria-hidden="true" />
            <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">
              Lineup
            </span>
          </div>
          <h2
            id="lineup-heading"
            className="text-4xl sm:text-5xl font-black text-white"
          >
            Sanatçılar
          </h2>
          <p className="text-zinc-400 mt-3 max-w-lg">
            2025 yılında sahneye çıkacak isimler. Tam lineup için sayfayı ziyaret edin.
          </p>
        </motion.div>

        {/* Headliner Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {headliners.map((artist, i) => (
            <motion.article
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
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
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" aria-hidden="true" />
                {/* Day badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#ff3366]/90 text-white text-[10px] font-bold tracking-wide">
                    {artist.day}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-white font-bold text-lg leading-tight mb-1">
                  {artist.name}
                </h3>
                <p className="text-zinc-500 text-xs mb-2">{artist.genre}</p>
                <div className="flex items-center justify-between">
                  <span className="text-zinc-600 text-xs">{artist.country}</span>
                  <span className="text-[#ffd700] text-xs font-semibold">
                    {artist.time} · {artist.stage}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* More artists teaser + CTA */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 glass rounded-2xl border border-white/5"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ff3366]/10 flex items-center justify-center flex-shrink-0">
              <Mic2 className="w-5 h-5 text-[#ff3366]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-white font-semibold">+16 Daha Fazla Sanatçı</p>
              <p className="text-zinc-500 text-sm">Tam lineup açıklandı</p>
            </div>
          </div>
          <Link
            href="/lineup"
            className="btn-primary text-sm gap-2"
            aria-label="Tüm sanatçıları görüntüle"
          >
            Tüm Lineup
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
