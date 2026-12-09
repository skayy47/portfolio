import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { LangProvider } from "@/components/providers/LangProvider";
import { IDENTITY } from "@/lib/identity";

// The QR code on the printed CV lands here: French, rendered on the server.
export const metadata: Metadata = {
  title: `${IDENTITY.name} — Élève-ingénieur Big Data & IA · PFE février 2027`,
  description:
    "Oussama Skia, élève-ingénieur Big Data & IA à l’ISGA Casablanca. PFE de 4 à 6 mois dès février 2027. Sept projets IA et data, en ligne et mesurés.",
  alternates: { canonical: "/fr", languages: { en: "/", fr: "/fr" } },
  openGraph: {
    title: `${IDENTITY.name} — Élève-ingénieur Big Data & IA`,
    description: "PFE de 4 à 6 mois dès février 2027. Projets IA et data en ligne, chiffres vérifiables.",
    url: "https://skay-portfolio.vercel.app/fr",
    locale: "fr_FR",
    type: "website",
  },
};

export default function HomeFr() {
  return (
    <LangProvider initialLocale="fr">
      <HomePage />
    </LangProvider>
  );
}
