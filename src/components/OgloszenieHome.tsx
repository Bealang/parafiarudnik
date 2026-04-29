"use client";
import { useState } from "react";
import Link from "next/link";

export default function OgloszenieHome({ ogloszenie, formattedDate }: { ogloszenie: any, formattedDate: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article style={{ marginBottom: "3rem" }}>
      <h3 style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>
        <Link href="/ogloszenia" className="hover:text-[var(--gold)] transition-colors text-[var(--navy)] no-underline">
          {ogloszenie.tytul}
        </Link>
      </h3>
      <div style={{ color: "var(--text-mid)", fontSize: "0.95rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: "bold" }}>
        <span className="material-symbols-outlined" style={{ fontSize: "1.1rem" }}>calendar_today</span>
        Opublikowano: {formattedDate}
      </div>
      
      <div className={`relative ${expanded ? "" : "max-h-[300px] overflow-hidden md:max-h-none md:overflow-visible"}`}>
        <div 
          className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[#1a2b3c] prose-a:text-[#b8860b]"
          dangerouslySetInnerHTML={{ __html: ogloszenie.tresc.replace(/&nbsp;/g, ' ') }}
        />
        
        {/* Gradient blur on mobile when not expanded */}
        {!expanded && (
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--light-grey)] to-transparent md:hidden" />
        )}
      </div>

      {!expanded ? (
        <button 
          onClick={() => setExpanded(true)} 
          className="mt-4 text-[var(--gold)] font-bold uppercase tracking-wider flex items-center gap-1 md:hidden hover:text-[var(--navy)] transition-colors"
        >
          Czytaj dalej <span className="material-symbols-outlined">expand_more</span>
        </button>
      ) : (
        <button 
          onClick={() => setExpanded(false)} 
          className="mt-6 text-[var(--gold)] font-bold uppercase tracking-wider flex items-center gap-1 md:hidden hover:text-[var(--navy)] transition-colors"
        >
          Zwiń ogłoszenie <span className="material-symbols-outlined">expand_less</span>
        </button>
      )}
      
      <div className="mt-8 pt-6 border-t border-[var(--border)]">
        <Link href="/ogloszenia" className="btn-outline">
          <span className="material-symbols-outlined">menu_book</span>
          Przejdź do archiwum
        </Link>
      </div>
    </article>
  );
}
