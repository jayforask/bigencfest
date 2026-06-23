"use client";

import { motion } from "framer-motion";
import { FAQ, FESTIVAL_INFO } from "@/lib/data";
import { useState } from "react";
import { Music2, Users, MapPin, Star, ExternalLink } from "lucide-react";

const stats = [
  { value: "10+", label: "Yıllık Deneyim" },
  { value: "50+", label: "Etkinlik / Yıl" },
  { value: "100K+", label: "Mutlu Katılımcı" },
  { value: "200+", label: "Sanatçı İşbirliği" },
];

const values = [
  {
    icon: Music2,
    title: "Müzik Önce",
    desc: "Her kararımızın merkezinde müziğin kalitesi ve sanatçının sahne deneyimi yer alır.",
  },
  {
    icon: Users,
    title: "Topluluk",
    desc: "BIGENCFEST sadece bir festival değil, aynı duyguları paylaşan insanların buluşma noktasıdır.",
  },
  {
    icon: MapPin,
    title: "Akdeniz Ruhu",
    desc: "Antalya'nın eşsiz doğası ve kültürü festivalimizin DNA'sının ayrılmaz bir parçasıdır.",
  },
  {
    icon: Star,
    title: "Mükemmellik",
    desc: "Sahne kurulumundan yiyecek seçeneklerine kadar her detayda en iyiyi sunmayı hedefliyoruz.",
  },
];

export default function AboutPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0a0814] to-[#080808] py-20 mb-16">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/8 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#ff3366] text-xs font-bold tracking-widest uppercase mb-3">BIGENCFEST 2025</p>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              HAKK<span className="gradient-text">INDA</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto">
              Müziğin gücüne inanıyoruz. Her yaz, Akdeniz'in kıyısında bu inancı binlerce insanla paylaşıyoruz.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Organizer section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" aria-hidden="true" />
              <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">Organizatör</span>
            </div>
            <h2 className="text-3xl font-black text-white mb-4">Akdeniz Etkinlik</h2>
            <p className="text-zinc-400 leading-relaxed mb-4">
              2015 yılında Antalya'da kurulan Akdeniz Etkinlik, Türkiye'nin güney sahillerinde müzik ve kültür etkinlikleri düzenleme konusunda lider bir organizasyon firmasıdır.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Her yıl düzenlediğimiz BIGENCFEST ile yerel ve uluslararası sanatçıları Akdeniz'in büyülü atmosferinde bir araya getiriyoruz. Müziği sadece dinlemek değil, hissetmek için buradayız.
            </p>
            <a
              href={FESTIVAL_INFO.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#ff3366] hover:underline text-sm font-semibold"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              @akdenizetkinlik
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass rounded-2xl p-6 border border-white/5 text-center"
              >
                <p className="text-3xl font-black gradient-text mb-1">{stat.value}</p>
                <p className="text-zinc-500 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="section-divider" aria-hidden="true" />
            <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">Değerlerimiz</span>
          </div>
          <h2 className="text-3xl font-black text-white mb-10">Ne İçin Duruyoruz?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-[#ff3366]/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#ff3366]/10 flex items-center justify-center mb-4">
                  <v.icon className="w-5 h-5 text-[#ff3366]" aria-hidden="true" />
                </div>
                <h3 className="text-white font-bold mb-2">{v.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="faq"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="section-divider" aria-hidden="true" />
            <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">SSS</span>
          </div>
          <h2 className="text-3xl font-black text-white mb-8">Sık Sorulan Sorular</h2>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="glass rounded-xl border border-white/5 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="text-white font-medium">{item.q}</span>
                  <span className={`text-zinc-400 text-xl transition-transform flex-shrink-0 ${openFaq === i ? "rotate-45" : ""}`} aria-hidden="true">+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
