import type { Metadata } from "next";
import LineupPageClient from "./LineupPageClient";

export const metadata: Metadata = {
  title: "Lineup",
  description:
    "BIGENCFEST 2025 tüm sanatçı kadrosu. Ezhel, Ceza, Dolu Kadehi Ters Tut, Zeynep Bastık ve daha fazlası.",
};

export default function LineupPage() {
  return <LineupPageClient />;
}
