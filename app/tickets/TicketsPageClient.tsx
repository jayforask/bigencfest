"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, X, Star, ArrowRight, Shield, RotateCcw, Ticket } from "lucide-react";
import { TICKETS, FAQ } from "@/lib/data";
import { useState } from "react";

export default function TicketsPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#1a0810] to-[#080808] py-20 mb-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#ff3366]/10 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-[#ff3366] text-xs font-bold tracking-widest uppercase mb-3">BIGENCFEST 2025</p>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              BİLET<span className="gradient-text">LER</span>
            </h1>
            <p className="text-zinc-400 text-lg">Sınırlı sayıda bilet — erken al, garantile.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-6 mb-14"
        >
          {[
            { icon: Shield, label: "Güvenli Ödeme" },
            { icon: Ticket, label: "E-posta Teslimat" },
            { icon: RotateCcw, label: "30 Gün İade" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-zinc-500 text-sm">
              <item.icon className="w-4 h-4 text-[#ff3366]" aria-hidden="true" />
              {item.label}
            </div>
          ))}
        </motion.div>

        {/* Ticket Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {TICKETS.map((ticket, i) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative ticket-card rounded-2xl border overflow-hidden ${
                ticket.popular ? "border-[#ff3366]/50 scale-[1.02]" : "border-white/5"
              }`}
            >
              {ticket.popular && (
                <div className="absolute top-0 left-0 right-0 flex justify-center">
                  <span className="bg-[#ff3366] text-white text-[10px] font-black tracking-widest uppercase px-6 py-1.5 rounded-b-lg flex items-center gap-1">
                    <Star className="w-3 h-3" aria-hidden="true" />
                    En Popüler
                  </span>
                </div>
              )}
              <div className={`bg-gradient-to-b ${ticket.color} p-7 ${ticket.popular ? "pt-10" : ""}`}>
                <h2 className="text-white font-bold text-lg mb-1">{ticket.name}</h2>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black" style={{ color: ticket.accent }}>{ticket.price}</span>
                </div>
                <p className="text-zinc-500 text-xs mb-6">{ticket.priceNote}</p>
                <div className="w-full h-px bg-white/5 mb-5" aria-hidden="true" />
                <ul className="space-y-2.5 mb-6" aria-label={`${ticket.name} içeriği`}>
                  {ticket.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: ticket.accent }} aria-hidden="true" />
                      <span className="text-zinc-300 text-sm">{f}</span>
                    </li>
                  ))}
                  {ticket.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 opacity-40">
                      <X className="w-4 h-4 mt-0.5 flex-shrink-0 text-zinc-500" aria-hidden="true" />
                      <span className="text-zinc-500 text-sm line-through">{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: ticket.popular ? `linear-gradient(135deg, ${ticket.accent}, #cc2255)` : "rgba(255,255,255,0.06)",
                    color: ticket.popular ? "white" : ticket.accent,
                    boxShadow: ticket.popular ? `0 8px 30px ${ticket.accent}30` : "none",
                  }}
                  aria-label={`${ticket.name} bileti satın al`}
                >
                  {ticket.cta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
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
                  <span className={`text-zinc-400 transition-transform flex-shrink-0 ${openFaq === i ? "rotate-45" : ""}`} aria-hidden="true">+</span>
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
