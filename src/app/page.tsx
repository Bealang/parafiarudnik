import Link from "next/link";
import db from "@/data/db.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strona Główna",
  description:
    "Oficjalna strona Parafii Świętego Maksymiliana Marii Kolbego w Rudniku. Ogłoszenia, intencje mszalne, godziny Mszy i kontakt.",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function stripHtml(html: string) {
  if (!html) return "";
  return html.replace(/<[^>]*>?/gm, "");
}

export default function HomePage() {
  const lastOgloszenie = db.ogloszenia[0];
  const lastIntencje = db.intencje[0];
  const recentNews = db.aktualnosci.slice(0, 3);

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="hero"
        style={{
          position: "relative",
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "url('/parafiazdj.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(10, 20, 35, 0.75)", // Darker, formal overlay
            zIndex: 1
          }}
        />
        <div style={{ position: "relative", zIndex: 2, padding: "2rem", maxWidth: "900px" }}>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontFamily: "var(--font-playfair), serif",
              color: "white",
              textShadow: "2px 4px 6px rgba(0,0,0,0.6)",
              marginBottom: "1.5rem",
              lineHeight: 1.2
            }}
          >
            Parafia pw. Świętego Maksymiliana Marii Kolbego w Rudniku
          </h1>
          <hr style={{ borderTop: "3px solid var(--gold)", width: "120px", margin: "0 auto 2rem auto" }} />
          <p style={{ fontSize: "1.25rem", color: "#f4f4f4", fontWeight: 300, letterSpacing: "0.02em" }}>
            Witamy serdecznie na oficjalnej stronie internetowej naszej parafii.
          </p>
        </div>
      </section>

      {/* ─── MAIN CONTENT ──────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col lg:flex-row gap-12">
        
        {/* LEFT COLUMN - Ogloszenia (Classic Blog Style) */}
        <div className="lg:w-2/3">
          <h2 className="section-title" id="ogloszenia">Ogłoszenia Duszpasterskie</h2>
          
          {lastOgloszenie && (
            <article style={{ marginBottom: "3rem" }}>
              <h3 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
                <Link href="/ogloszenia" className="hover:text-[var(--gold)] transition-colors text-[var(--navy)] no-underline">
                  {lastOgloszenie.tytul}
                </Link>
              </h3>
              <div style={{ color: "var(--text-mid)", fontSize: "0.95rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: "bold" }}>
                <span className="material-symbols-outlined" style={{ fontSize: "1.1rem" }}>calendar_today</span>
                Opublikowano: {formatDate(lastOgloszenie.data)}
              </div>
              
              <div 
                className="prose prose-lg max-w-none break-words prose-headings:font-serif prose-headings:text-[#1a2b3c] prose-a:text-[#b8860b]"
                dangerouslySetInnerHTML={{ __html: lastOgloszenie.tresc }}
              />
              
              <div className="mt-8 pt-6 border-t border-[var(--border)]">
                <Link href="/ogloszenia" className="btn-outline">
                  <span className="material-symbols-outlined">menu_book</span>
                  Archiwum Ogłoszeń
                </Link>
              </div>
            </article>
          )}
        </div>

        {/* RIGHT COLUMN - Sidebar */}
        <aside className="lg:w-1/3 flex flex-col gap-8">
          
          {/* MSZE SW. */}
          <div className="classic-box shadow-md">
            <h3 style={{ fontSize: "1.4rem", marginBottom: "1.5rem", borderBottom: "2px solid var(--gold)", paddingBottom: "0.75rem", color: "var(--navy)" }} id="msze" className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[var(--gold)]">schedule</span>
              Porządek Nabożeństw
            </h3>
            
            <h4 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text-mid)", textTransform: "uppercase", tracking: "0.05em" }}>Niedziele i Święta</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem 0" }}>
              {["7:00", "9:00", "11:00", "16:00"].map((h) => (
                <li key={h} style={{ borderBottom: "1px solid var(--border)", padding: "0.5rem 0" }}>
                  <strong className="text-2xl text-[var(--navy)]">{h}</strong>
                </li>
              ))}
            </ul>

            <h4 style={{ fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text-mid)", textTransform: "uppercase", tracking: "0.05em" }}>Dni Powszednie</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li style={{ borderBottom: "1px solid var(--border)", padding: "0.5rem 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="text-[var(--text-mid)]">Rano:</span> <strong className="text-xl text-[var(--navy)]">6:45</strong>
              </li>
              <li style={{ padding: "0.5rem 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="text-[var(--text-mid)]">Wieczorem:</span> <strong className="text-xl text-[var(--navy)]">18:00</strong>
              </li>
            </ul>
          </div>

          {/* INTENCJE */}
          <div className="classic-box shadow-md">
            <h3 style={{ fontSize: "1.4rem", marginBottom: "1rem", borderBottom: "2px solid var(--gold)", paddingBottom: "0.75rem" }} className="flex items-center gap-2">
              <span className="material-symbols-outlined">list_alt</span>
              Intencje Mszalne
            </h3>
            {lastIntencje && (
              <div className="pt-2">
                <p style={{ fontWeight: "bold", fontSize: "1.1rem", marginBottom: "1rem", color: "var(--navy)" }}>
                  Tydzień: {lastIntencje.tydzien}
                </p>
                <Link href="/intencje" className="btn-primary w-full justify-center py-3">
                  Sprawdź intencje
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ─── AKTUALNOSCI WIDGET ─────────────────────────────────── */}
      <div className="bg-[#e2e8f0] py-16 border-t border-[#cbd5e1]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end border-b-4 border-[var(--gold)] pb-3 mb-8">
            <h2 className="text-3xl lg:text-4xl font-serif text-[var(--navy)] font-bold m-0">Aktualności Parafialne</h2>
            <Link href="/aktualnosci" className="hidden md:flex text-[var(--navy)] font-bold hover:text-[var(--gold)] transition-colors items-center gap-1">
              Więcej aktualności <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentNews.map((item) => (
              <article key={item.id} className="bg-white border border-[var(--border)] p-6 shadow-sm flex flex-col group">
                <div className="text-[var(--text-mid)] text-sm mb-3 flex items-center gap-2 font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[var(--gold)] text-lg">calendar_today</span>
                  <time dateTime={item.data}>{formatDate(item.data)}</time>
                </div>
                
                <h3 className="text-xl font-bold text-[var(--navy)] mb-4 leading-snug group-hover:text-[var(--gold)] transition-colors">
                  <Link href={`/aktualnosci/${item.id}`} className="no-underline text-inherit block">
                    {item.tytul}
                  </Link>
                </h3>
                
                <p className="text-[#444] flex-grow leading-relaxed mb-6">
                  {stripHtml(item.tresc).slice(0, 120)}...
                </p>
                
                <Link href={`/aktualnosci/${item.id}`} className="text-[var(--navy)] font-bold uppercase tracking-wide text-sm flex items-center gap-1 hover:text-[var(--gold)] transition-colors mt-auto w-max">
                  Czytaj dalej <span className="material-symbols-outlined text-base">east</span>
                </Link>
              </article>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/aktualnosci" className="btn-outline w-full justify-center">
              Wszystkie aktualności
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
