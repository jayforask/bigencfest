"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, X, Star, ArrowRight } from "lucide-react";
import { TICKETS } from "@/lib/data";

export default function TicketsSection() {
  return (
    <section
      id="tickets"
      className="py-24 bg-[#080808] relative overflow-hidden"
      aria-labelledby="tickets-heading"
    >
      {/* BG glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff3366]/4 blur-[150px] rounded-full pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" aria-hidden="true" />
            <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">
              Biletler
            </span>
            <div className="section-divider" aria-hidden="true" />
          </div>
          <h2
            id="tickets-heading"
            className="text-4xl sm:text-5xl font-black text-white mb-3"
          >
            Biletini Seç
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Sınırlı sayıda bilet. Erken al, daha ucuza kazan.
          </p>
        </motion.div>

        {/* Ticket Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TICKETS.map((ticket, i) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative ticket-card rounded-2xl border overflow-hidden ${
                ticket.popular
                  ? "border-[#ff3366]/50 scale-[1.02]"
                  : "border-white/5"
              }`}
            >
              {/* Popular badge */}
              {ticket.popular && (
                <div className="absolute top-0 left-0 right-0 flex justify-center">
                  <span className="bg-[#ff3366] text-white text-[10px] font-black tracking-widest uppercase px-6 py-1.5 rounded-b-lg flex items-center gap-1">
                    <Star className="w-3 h-3" aria-hidden="true" />
                    En Popüler
                  </span>
                </div>
              )}

              <div className={`bg-gradient-to-b ${ticket.color} p-7 ${ticket.popular ? "pt-10" : ""}`}>
                {/* Name + Price */}
                <h3 className="text-white font-bold text-lg mb-1">{ticket.name}</h3>
                <div className="flex items-end gap-1 mb-1">
                  <span
                    className="text-4xl font-black"
                    style={{ color: ticket.accent }}
                  >
                    {ticket.price}
                  </span>
                </div>
                <p className="text-zinc-500 text-xs mb-6">{ticket.priceNote}</p>

                {/* Divider */}
                <div className="w-full h-px bg-white/5 mb-5" aria-hidden="true" />

                {/* Features */}
                <ul className="space-y-2.5 mb-6" aria-label={`${ticket.name} içeriği`}>
                  {ticket.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 mt-0.5 flex-shrink-0"
                        style={{ color: ticket.accent }}
                        aria-hidden="true"
                      />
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

                {/* CTA */}
                <Link
                  href="/tickets"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: ticket.popular
                      ? `linear-gradient(135deg, ${ticket.accent}, #cc2255)`
                      : "rgba(255,255,255,0.06)",
                    color: ticket.popular ? "white" : ticket.accent,
                    boxShadow: ticket.popular ? `0 8px 30px ${ticket.accent}30` : "none",
                  }}
                  aria-label={`${ticket.name} bileti satın al`}
                >
                  {ticket.cta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-zinc-600 text-xs mt-8"
        >
          Güvenli ödeme · Bilet teslimi e-posta ile · Festival tarihinden 30 gün öncesine kadar tam iade
        </motion.p>
      </div>
    </section>
  );
}
