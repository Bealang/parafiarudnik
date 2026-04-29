"use client";
import { useState } from "react";
import Link from "next/link";
import Pagination from "@/components/Pagination";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function AktualnosciClient({ data }: { data: any[] }) {
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const currentItems = data.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (p: number) => {
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="section-title">Aktualności Parafialne</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {currentItems.map((item) => (
          <article key={item.id} className="classic-box" aria-label={item.tytul} style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                width: "100%",
                height: "180px",
                background: "var(--navy)",
                marginBottom: "1.25rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(255,255,255,0.1)",
              }}
              aria-hidden="true"
            >
              <span className="material-symbols-outlined" style={{ fontSize: "5rem" }}>church</span>
            </div>
            
            <div style={{ color: "var(--text-mid)", fontSize: "0.85rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
              <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>calendar_today</span>
              <time dateTime={item.data}>{formatDate(item.data)}</time>
            </div>
            
            <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>
              <Link href={`/aktualnosci/${item.id}`} style={{ color: "inherit", textDecoration: "none" }}>
                {item.tytul}
              </Link>
            </h2>
            
            <p style={{ fontSize: "1rem", flexGrow: 1 }}>
              {item.tresc.replace(/&nbsp;/g, ' ').slice(0, 150).replace(/<[^>]+>/g, '')}...
            </p>
            
            <div style={{ marginTop: "1rem" }}>
              <Link href={`/aktualnosci/${item.id}`} className="btn-outline">
                Czytaj dalej
              </Link>
            </div>
          </article>
        ))}
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
}
