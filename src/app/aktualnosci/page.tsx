import db from "@/data/db.json";
import type { Metadata } from "next";
import AktualnosciClient from "./AktualnosciClient";

export const metadata: Metadata = {
  title: "Aktualności",
  description: "Najnowsze aktualności z życia Parafii św. Maksymiliana Kolbego w Rudniku.",
};

export default function AktualnosciPage() {
  const sorted = [...db.aktualnosci].sort(
    (a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()
  );

  return <AktualnosciClient data={sorted} />;
}
