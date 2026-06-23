"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, CheckCircle } from "lucide-react";
import { FESTIVAL_INFO } from "@/lib/data";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Ad Soyad zorunludur.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Geçerli bir e-posta girin.";
    if (!form.message.trim()) e.message = "Mesaj zorunludur.";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#080808] relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ffd700]/4 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="section-divider" aria-hidden="true" />
            <span className="text-[#ff3366] text-xs font-bold tracking-widest uppercase">
              İletişim
            </span>
          </div>
          <h2
            id="contact-heading"
            className="text-4xl sm:text-5xl font-black text-white"
          >
            Bize Ulaşın
          </h2>
          <p className="text-zinc-400 mt-3 max-w-lg">
            Sorularınız için formu doldurun veya doğrudan bize ulaşın.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {[
              {
                icon: Mail,
                label: "E-posta",
                value: FESTIVAL_INFO.contact.email,
                href: `mailto:${FESTIVAL_INFO.contact.email}`,
                color: "text-[#ff3366]",
                bg: "bg-[#ff3366]/10",
              },
              {
                icon: Phone,
                label: "Telefon",
                value: FESTIVAL_INFO.contact.phone,
                href: `tel:${FESTIVAL_INFO.contact.phone.replace(/\s/g, "")}`,
                color: "text-[#ffd700]",
                bg: "bg-[#ffd700]/10",
              },
              {
                icon: MapPin,
                label: "Adres",
                value: FESTIVAL_INFO.contact.address,
                href: "https://maps.google.com",
                color: "text-purple-400",
                bg: "bg-purple-400/10",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.icon === MapPin ? "_blank" : undefined}
                rel={item.icon === MapPin ? "noopener noreferrer" : undefined}
                className="flex items-start gap-4 p-5 glass rounded-2xl border border-white/5 hover:border-white/10 transition-all group"
              >
                <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-zinc-500 text-xs mb-1">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Map placeholder */}
            <div className="map-placeholder h-48 flex items-center justify-center" aria-label="Harita: Konyaaltı Sahil Amfisi, Antalya">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-zinc-600 mx-auto mb-2" aria-hidden="true" />
                <p className="text-zinc-600 text-sm">Konyaaltı Sahil Amfisi</p>
                <p className="text-zinc-700 text-xs">Antalya, Türkiye</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 glass rounded-2xl border border-white/5">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle className="w-16 h-16 text-[#ff3366] mx-auto mb-4" aria-hidden="true" />
                </motion.div>
                <h3 className="text-white text-xl font-bold mb-2">Mesajınız İletildi!</h3>
                <p className="text-zinc-400 text-sm max-w-xs">
                  En kısa sürede size geri döneceğiz. Instagram'dan da ulaşabilirsiniz:{" "}
                  <a
                    href={FESTIVAL_INFO.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#ff3366] hover:underline"
                  >
                    @akdenizetkinlik
                  </a>
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
                aria-label="İletişim formu"
              >
                <div>
                  <label htmlFor="name" className="block text-zinc-400 text-sm mb-1.5">
                    Ad Soyad <span className="text-[#ff3366]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    className="form-input"
                    placeholder="Adınız Soyadınız"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="text-[#ff3366] text-xs mt-1.5">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-zinc-400 text-sm mb-1.5">
                    E-posta <span className="text-[#ff3366]" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="form-input"
                    placeholder="ornek@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-[#ff3366] text-xs mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-zinc-400 text-sm mb-1.5">
                    Telefon
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className="form-input"
                    placeholder="+90 5xx xxx xx xx"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-zinc-400 text-sm mb-1.5">
                    Mesaj <span className="text-[#ff3366]" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="form-input resize-none"
                    placeholder="Mesajınızı buraya yazın..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="text-[#ff3366] text-xs mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                      Gönderiliyor...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Gönder
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
