import type { Metadata } from "next";
import TicketsPageClient from "./TicketsPageClient";

export const metadata: Metadata = {
  title: "Biletler",
  description:
    "BIGENCFEST 2025 bilet seçenekleri. Tek gün, 3 günlük tam pas ve VIP biletler.",
};

export default function TicketsPage() {
  return <TicketsPageClient />;
}
