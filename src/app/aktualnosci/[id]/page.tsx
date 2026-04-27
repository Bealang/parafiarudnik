import db from "@/data/db.json";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Params = { id: string };

export async function generateStaticParams() {
  return db.aktualnosci.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = db.aktualnosci.find((a) => a.id === id);
  return {
    title: item?.tytul ?? "Aktualność",
    description: item?.tresc?.slice(0, 160),
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function AktualnoscPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const item = db.aktualnosci.find((a) => a.id === id);
  if (!item) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/aktualnosci" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--navy)", textDecoration: "none", marginBottom: "2rem", fontWeight: "bold" }}>
        <span className="material-symbols-outlined">arrow_back</span>
        Wróć do aktualności
      </Link>

      <article>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{item.tytul}</h1>
        
        <div style={{ color: "var(--text-mid)", fontSize: "0.95rem", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
          <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>calendar_today</span>
          Opublikowano: <time dateTime={item.data}>{formatDate(item.data)}</time>
        </div>

        <div style={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
          {item.tresc.split("\n\n").map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
