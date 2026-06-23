import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "Hakkında",
  description:
    "BIGENCFEST ve Akdeniz Etkinlik hakkında. Festivalin hikayesi, değerleri ve vizyonu.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
