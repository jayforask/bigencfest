"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Music2, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { FESTIVAL_INFO } from "@/lib/data";

const footerLinks = [
  {
    title: "Festival",
    links: [
      { label: "Ana Sayfa", href: "/" },
      { label: "Lineup", href: "/lineup" },
      { label: "Program", href: "/program" },
      { label: "Galeri", href: "/#gallery" },
    ],
  },
  {
    title: "Bilgi",
    links: [
      { label: "Biletler", href: "/tickets" },
      { label: "Hakkında", href: "/about" },
      { label: "SSS", href: "/about#faq" },
      { label: "İletişim", href: "/contact" },
    ],
  },
];

const socialLinks = [
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
    href: FESTIVAL_INFO.socialLinks.instagram,
    label: "Instagram",
    color: "hover:text-pink-400",
  },
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    href: FESTIVAL_INFO.socialLinks.twitter,
    label: "Twitter / X",
    color: "hover:text-sky-400",
  },
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    href: FESTIVAL_INFO.socialLinks.youtube,
    label: "YouTube",
    color: "hover:text-red-400",
  },
  {
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    href: FESTIVAL_INFO.socialLinks.facebook,
    label: "Facebook",
    color: "hover:text-blue-400",
  },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="bg-[#060606] border-t border-white/5 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#ff3366] to-[#ffd700] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Music2 className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-2xl font-black tracking-wider gradient-text">
                BIGENCFEST
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4 max-w-xs">
              {FESTIVAL_INFO.tagline} — Akdeniz'in eşsiz atmosferinde üç gün boyunca müziğin tam ortasında olun.
            </p>
            <p className="text-zinc-500 text-xs mb-5">
              Düzenleyen:{" "}
              <a
                href={FESTIVAL_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ff3366] hover:underline inline-flex items-center gap-1"
              >
                Akdeniz Etkinlik
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </p>
            {/* Social */}
            <div className="flex items-center gap-3" role="list" aria-label="Sosyal medya bağlantıları">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-lg glass flex items-center justify-center text-zinc-500 transition-colors ${s.color}`}
                  aria-label={s.label}
                  role="listitem"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
                {group.title}
              </h3>
              <ul className="space-y-2.5" role="list">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-zinc-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="glass rounded-xl p-5 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={`mailto:${FESTIVAL_INFO.contact.email}`}
            className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#ff3366]/10 flex items-center justify-center group-hover:bg-[#ff3366]/20 transition-colors flex-shrink-0">
              <Mail className="w-4 h-4 text-[#ff3366]" aria-hidden="true" />
            </div>
            <span className="text-sm truncate">{FESTIVAL_INFO.contact.email}</span>
          </a>
          <a
            href={`tel:${FESTIVAL_INFO.contact.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#ffd700]/10 flex items-center justify-center group-hover:bg-[#ffd700]/20 transition-colors flex-shrink-0">
              <Phone className="w-4 h-4 text-[#ffd700]" aria-hidden="true" />
            </div>
            <span className="text-sm">{FESTIVAL_INFO.contact.phone}</span>
          </a>
          <div className="flex items-center gap-3 text-zinc-400">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-4 h-4 text-purple-400" aria-hidden="true" />
            </div>
            <span className="text-sm">{FESTIVAL_INFO.contact.address}</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-600 text-xs">
            © {new Date().getFullYear()} BIGENCFEST · Tüm hakları saklıdır.
          </p>
          <p className="text-zinc-600 text-xs">
            Akdeniz Etkinlik tarafından düzenlenmektedir.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about#privacy" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">
              Gizlilik
            </Link>
            <Link href="/about#terms" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">
              Kullanım Koşulları
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
