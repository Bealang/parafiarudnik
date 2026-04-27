import KontaktClient from "./KontaktClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Adres, telefon, godziny kancelarii i numer konta Parafii św. Maksymiliana Kolbego w Rudniku.",
};

export default function KontaktPage() {
  return <KontaktClient />;
}
