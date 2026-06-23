import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "BIGENCFEST ve Akdeniz Etkinlik ile iletişime geçin. Sorularınız için formu doldurun.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-16">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0f0a14] to-[#080808] pt-20 pb-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[#ffd700]/6 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <p className="text-[#ff3366] text-xs font-bold tracking-widest uppercase mb-3">
            Akdeniz Etkinlik
          </p>
          <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
            İLETİ<span className="gradient-text">ŞİM</span>
          </h1>
          <p className="text-zinc-400 text-lg">
            Sorularınız için bizimle iletişime geçin.
          </p>
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
