import db from "@/data/db.json";
import type { Metadata } from "next";
import IntencjeClient from "./IntencjeClient";

export const metadata: Metadata = {
  title: "Intencje Mszalne",
  description: "Aktualne intencje mszalne Parafii św. Maksymiliana Kolbego w Rudniku.",
};

export default function IntencjePage() {
  return <IntencjeClient data={db.intencje} />;
}
