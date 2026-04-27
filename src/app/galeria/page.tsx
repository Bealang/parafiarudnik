import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeria",
  description: "Galeria zdjęć z życia Parafii św. Maksymiliana Kolbego w Rudniku.",
};

const GALERIE = [
  { id: "1", nazwa: "Nowi Ministranci 2016", icon: "group", count: 12 },
  { id: "2", nazwa: "Triduum Paschalne", icon: "church", count: 8 },
  { id: "3", nazwa: "Konkurs Palm Wielkanocnych", icon: "eco", count: 15 },
  { id: "4", nazwa: "I Komunia Święta 2012", icon: "menu_book", count: 20 },
  { id: "5", nazwa: "Droga Krzyżowa", icon: "signpost", count: 10 },
  { id: "6", nazwa: "Kościół – wnętrze i zewnętrze", icon: "account_balance", count: 18 },
];

export default function GaleriaPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="section-title">Galeria Parafialna</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALERIE.map((gal) => (
          <article
            key={gal.id}
            className="classic-box"
            style={{ cursor: "pointer", textAlign: "center" }}
            aria-label={`Galeria: ${gal.nazwa}, ${gal.count} zdjęć`}
          >
            <div
              aria-hidden="true"
              style={{
                width: "100%",
                height: "150px",
                background: "var(--light-grey)",
                border: "1px solid var(--border)",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--navy)",
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "4rem" }}>
                {gal.icon}
              </span>
            </div>
            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
              {gal.nazwa}
            </h2>
            <p style={{ color: "var(--text-mid)", fontSize: "0.9rem", margin: 0 }}>
              {gal.count} zdjęć
            </p>
          </article>
        ))}
      </div>

      <div className="classic-box" style={{ marginTop: "3rem", textAlign: "center", background: "#f9f9f9" }} role="note">
        <p style={{ margin: 0, fontStyle: "italic", color: "var(--text-mid)" }}>
          Galeria jest w trakcie rozbudowy. Wkrótce dostępne będą pełne albumy zdjęć.
        </p>
      </div>
    </div>
  );
}
