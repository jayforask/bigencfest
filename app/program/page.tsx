import type { Metadata } from "next";
import ProgramPageClient from "./ProgramPageClient";

export const metadata: Metadata = {
  title: "Program",
  description:
    "BIGENCFEST 2025 tam festival programı. 15–17 Ağustos saatlik sahne listesi.",
};

export default function ProgramPage() {
  return <ProgramPageClient />;
}
